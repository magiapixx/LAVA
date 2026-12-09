import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  B as t,
  C as n,
  D as r,
  E as i,
  L as a,
  N as o,
  P as s,
  b as c,
  c as l,
  j as u,
  l as d,
  o as f,
  p,
  s as m,
  v as h,
  x as g,
  z as _,
} from "./react.BKFLdfXh.mjs";
import {
  L as v,
  P as y,
  S as b,
  a as x,
  b as S,
  p as C,
  r as w,
  t as T,
} from "./motion.DKKTQDVQ.mjs";
import {
  A as E,
  C as D,
  Ct as O,
  Dt as k,
  E as A,
  I as j,
  L as M,
  O as N,
  R as P,
  S as F,
  St as I,
  T as L,
  Tt as R,
  W as z,
  Z as B,
  _t as V,
  a as H,
  bt as ee,
  d as U,
  dt as te,
  et as ne,
  ft as re,
  gt as ie,
  ht as W,
  i as G,
  jt as ae,
  l as oe,
  lt as se,
  ot as ce,
  r as K,
  st as q,
  t as le,
  tt as ue,
  ut as de,
  v as fe,
  vt as pe,
  w as J,
  xt as me,
  y as Y,
  yt as he,
  z as ge,
} from "./framer.VMGgtUFg.mjs";
import {
  B as _e,
  G as ve,
  H as ye,
  J as be,
  K as xe,
  L as Se,
  R as Ce,
  S as we,
  U as Te,
  V as Ee,
  W as De,
  X as Oe,
  Y as ke,
  _ as Ae,
  a as je,
  b as Me,
  c as Ne,
  d as Pe,
  f as Fe,
  l as Ie,
  o as Le,
  q as Re,
  s as ze,
  u as Be,
  v as Ve,
  x as He,
  y as Ue,
  z as We,
} from "./toplevel-deps.3PgXd2QL.mjs";
import { n as Ge, t as Ke } from "./shared-lib.BhHcYk7Q.mjs";
import { a as qe, i as Je, n as Ye, o as Xe, r as Ze, t as Qe } from "./sh8wTnxQI.D8bYkVWt.mjs";
import {
  a as $e,
  c as et,
  i as tt,
  n as nt,
  o as rt,
  r as it,
  s as at,
  t as ot,
} from "./oplXOJmwI.DsGvtDn6.mjs";
import { n as st, t as ct } from "./TWad18N7l.C6vqXBCm.mjs";
import { n as lt, t as ut } from "./woNJ9I1iY.I6jxPlZv.mjs";
import { i as dt, t as ft } from "./ERDJzzQHr.CYMHfxJb.mjs";
import { n as pt, r as mt } from "./augiA20Il.C2NfOcPR.mjs";
function ht(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var gt, _t, vt, yt, bt, X, xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, At, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    (m(),
      z(),
      T(),
      r(),
      (gt = k(R(U))),
      (_t = [`FNNhMD9_a`, `CSx8g5dGD`, `AoRFLNbhz`, `CBqs25r34`]),
      (vt = `framer-kkSDZ`),
      (yt = {
        AoRFLNbhz: `framer-v-rhrnr5`,
        CBqs25r34: `framer-v-12js91x`,
        CSx8g5dGD: `framer-v-9k9mmv`,
        FNNhMD9_a: `framer-v-1xq2c1i`,
      }),
      (bt = { delay: 0, duration: 1, ease: [0.96, -0.02, 0.38, 1.01], type: `tween` }),
      (X = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (xt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.3,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0, duration: 1, type: `spring` },
        x: 0,
        y: 0,
      }),
      (St = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.3,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 660,
      }),
      (Ct = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.4,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0.4, duration: 2, type: `spring` },
        x: 0,
        y: 0,
      }),
      (wt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.4,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 660,
      }),
      (Tt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.6,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0.8, duration: 1.6, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Et = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 1020,
      }),
      (Dt = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (Ot = b.create(a)),
      (kt = {
        "Desktop/End": `CSx8g5dGD`,
        "Desktop/Start": `FNNhMD9_a`,
        "Mobile/End": `CBqs25r34`,
        "Mobile/Start": `AoRFLNbhz`,
      }),
      (At = ({
        firstImage: e,
        height: t,
        id: n,
        mainImage: r,
        secondaryImage: i,
        width: a,
        ...o
      }) => ({
        ...o,
        bzGCxZlef: e ??
          o.bzGCxZlef ?? {
            alt: ``,
            pixelHeight: 1024,
            pixelWidth: 1024,
            src: `../../assets/images/wPiTvVSrHAk94Tes9APNKlRyKbI.png`,
            srcSet: `../../assets/images/wPiTvVSrHAk94Tes9APNKlRyKbI-e0ab8a.png 512w,../../assets/images/wPiTvVSrHAk94Tes9APNKlRyKbI.png 1024w`,
          },
        LFd6Pb2Zf: i ??
          o.LFd6Pb2Zf ?? {
            alt: ``,
            pixelHeight: 1024,
            pixelWidth: 1024,
            src: `../../assets/images/hF2JMM2CfWFcpKzEQoV0UbiYIA.png`,
            srcSet: `../../assets/images/hF2JMM2CfWFcpKzEQoV0UbiYIA-da334a.png 512w,../../assets/images/hF2JMM2CfWFcpKzEQoV0UbiYIA.png 1024w`,
          },
        uD5pBfuSj: r ??
          o.uD5pBfuSj ?? {
            alt: ``,
            pixelHeight: 1024,
            pixelWidth: 1536,
            positionX: `68.3%`,
            positionY: `36.4%`,
            src: `../../assets/images/IOJt5fgB3Aq1kSZsd5Ceo1vFVo.png`,
            srcSet: `../../assets/images/IOJt5fgB3Aq1kSZsd5Ceo1vFVo-569563.png 512w,../../assets/images/IOJt5fgB3Aq1kSZsd5Ceo1vFVo-08461e.png 1024w,../../assets/images/IOJt5fgB3Aq1kSZsd5Ceo1vFVo.png 1536w`,
          },
        variant: kt[o.variant] ?? o.variant ?? `FNNhMD9_a`,
      })),
      (jt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Mt = O(
        /* @__PURE__ */ p(function (e, t) {
          let n = g(null),
            r = t ?? n,
            a = i(),
            { activeLocale: o, setLocale: s } = W(),
            c = q(),
            {
              style: l,
              className: u,
              layoutId: p,
              variant: m,
              bzGCxZlef: h,
              LFd6Pb2Zf: _,
              uD5pBfuSj: v,
              ...y
            } = At(e),
            {
              baseVariant: x,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: T,
              gestureVariant: E,
              isLoading: D,
              setGestureState: O,
              setVariant: k,
              variants: A,
            } = I({
              cycleOrder: _t,
              defaultVariant: `FNNhMD9_a`,
              ref: r,
              variant: m,
              variantClassNames: yt,
            }),
            j = jt(e, A),
            { activeVariantCallback: M, delay: F } = ce(x),
            L = M(async (...e) => {
              await F(() => k(`CSx8g5dGD`, !0), 1500);
            }),
            R = M(async (...e) => {
              await F(() => k(`CBqs25r34`, !0), 1500);
            });
          V(x, { AoRFLNbhz: R, CBqs25r34: void 0, default: L });
          let z = N(vt);
          return /*#__PURE__*/ f(w, {
            id: p ?? a,
            children: /*#__PURE__*/ f(Ot, {
              animate: A,
              initial: !1,
              children: /*#__PURE__*/ f(Dt, {
                value: bt,
                children: /*#__PURE__*/ d(b.div, {
                  ...y,
                  ...T,
                  className: N(z, `framer-1xq2c1i`, u, S),
                  "data-framer-name": `Desktop/Start`,
                  "data-highlight": !0,
                  layoutDependency: j,
                  layoutId: `FNNhMD9_a`,
                  ref: r,
                  style: {
                    backgroundColor: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(21, 23, 34))`,
                    ...l,
                  },
                  ...ht(
                    {
                      AoRFLNbhz: { "data-framer-name": `Mobile/Start` },
                      CBqs25r34: { "data-framer-name": `Mobile/End`, "data-highlight": void 0 },
                      CSx8g5dGD: { "data-framer-name": `Desktop/End` },
                    },
                    x,
                    E
                  ),
                  children: [
                    /*#__PURE__*/ f(gt, {
                      __perspectiveFX: !1,
                      __smartComponentFX: !0,
                      __targetOpacity: 1,
                      animate: xt,
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: P((c?.y || 0) + ((c?.height || 800) * 0.5000000000000002 - 500)),
                        pixelHeight: 1024,
                        pixelWidth: 1024,
                        sizes: c?.width || `100vw`,
                        ...X(h),
                      },
                      className: `framer-1esr90y`,
                      "data-framer-appear-id": `1esr90y`,
                      "data-framer-name": `1`,
                      initial: St,
                      layoutDependency: j,
                      layoutId: `sVJZRv_BF`,
                      optimized: !0,
                      style: { scale: 0.3 },
                      variants: { CSx8g5dGD: { scale: 0.5 } },
                      ...ht(
                        {
                          AoRFLNbhz: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  ((c?.height || 944) * 0.5000000000000002 -
                                    ((c?.height || 944) * 1) / 2)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              ...X(h),
                            },
                          },
                          CBqs25r34: {
                            animate: void 0,
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) + ((c?.height || 944) * 0.5000000000000002 - 52)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              ...X(h),
                            },
                            initial: void 0,
                            optimized: void 0,
                          },
                          CSx8g5dGD: {
                            animate: void 0,
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  ((c?.height || 800) * 0.5000000000000002 -
                                    ((c?.height || 800) * 1) / 2)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              ...X(h),
                            },
                            initial: void 0,
                            optimized: void 0,
                          },
                        },
                        x,
                        E
                      ),
                    }),
                    /*#__PURE__*/ f(gt, {
                      __perspectiveFX: !1,
                      __smartComponentFX: !0,
                      __targetOpacity: 1,
                      animate: Ct,
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: P((c?.y || 0) + ((c?.height || 800) * 0.5000000000000002 - 500)),
                        pixelHeight: 1024,
                        pixelWidth: 1024,
                        sizes: c?.width || `100vw`,
                        ...X(_),
                      },
                      className: `framer-4soasr`,
                      "data-framer-appear-id": `4soasr`,
                      "data-framer-name": `2`,
                      initial: wt,
                      layoutDependency: j,
                      layoutId: `tyvtFWYrE`,
                      optimized: !0,
                      style: { scale: 0.4 },
                      variants: { CSx8g5dGD: { scale: 0.5 } },
                      ...ht(
                        {
                          AoRFLNbhz: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  ((c?.height || 944) * 0.5000000000000002 -
                                    ((c?.height || 944) * 1) / 2)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              ...X(_),
                            },
                          },
                          CBqs25r34: {
                            animate: void 0,
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) + ((c?.height || 944) * 0.5000000000000002 - 65)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              ...X(_),
                            },
                            initial: void 0,
                            optimized: void 0,
                          },
                          CSx8g5dGD: {
                            animate: void 0,
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  ((c?.height || 800) * 0.5000000000000002 -
                                    ((c?.height || 800) * 1) / 2)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              ...X(_),
                            },
                            initial: void 0,
                            optimized: void 0,
                          },
                        },
                        x,
                        E
                      ),
                    }),
                    /*#__PURE__*/ f(gt, {
                      __perspectiveFX: !1,
                      __smartComponentFX: !0,
                      __targetOpacity: 1,
                      animate: Tt,
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: P(
                          (c?.y || 0) +
                            ((c?.height || 800) * 0.5000000000000002 - ((c?.height || 800) * 1) / 2)
                        ),
                        pixelHeight: 1024,
                        pixelWidth: 1536,
                        sizes: c?.width || `100vw`,
                        ...X(v),
                      },
                      className: `framer-1g4fguj`,
                      "data-framer-appear-id": `1g4fguj`,
                      "data-framer-name": `3`,
                      initial: Et,
                      layoutDependency: j,
                      layoutId: `ou__RH9Ot`,
                      optimized: !0,
                      style: { scale: 0.6 },
                      variants: { CBqs25r34: { scale: 1 }, CSx8g5dGD: { scale: 1 } },
                      ...ht(
                        {
                          AoRFLNbhz: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  ((c?.height || 944) * 0.5000000000000002 -
                                    ((c?.height || 944) * 1) / 2)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1536,
                              sizes: c?.width || `100vw`,
                              ...X(v),
                            },
                          },
                          CBqs25r34: {
                            animate: void 0,
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  ((c?.height || 944) * 0.5000000000000002 -
                                    ((c?.height || 944) * 1) / 2)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1536,
                              sizes: c?.width || `100vw`,
                              ...X(v),
                            },
                            initial: void 0,
                            optimized: void 0,
                          },
                          CSx8g5dGD: { animate: void 0, initial: void 0, optimized: void 0 },
                        },
                        x,
                        E
                      ),
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-kkSDZ.framer-1owu1x9, .framer-kkSDZ .framer-1owu1x9 { display: block; }`,
          `.framer-kkSDZ.framer-1xq2c1i { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; min-height: 800px; overflow: hidden; padding: 0px; position: relative; width: 1200px; }`,
          `.framer-kkSDZ .framer-1esr90y { flex: none; height: calc(var(--framer-viewport-height, 100vh) * 1); left: calc(50.00000000000002% - 100% / 2); overflow: hidden; position: absolute; top: calc(50.00000000000002% - 100vh / 2); width: 100%; z-index: 1; }`,
          `.framer-kkSDZ .framer-4soasr { flex: none; height: calc(var(--framer-viewport-height, 100vh) * 1); left: calc(50.00000000000002% - 100% / 2); overflow: hidden; position: absolute; top: calc(50.00000000000002% - 100vh / 2); width: 100%; z-index: 2; }`,
          `.framer-kkSDZ .framer-1g4fguj { flex: none; height: 100%; left: calc(50.00000000000002% - 100% / 2); overflow: hidden; position: absolute; top: calc(50.00000000000002% - 100% / 2); width: 100%; z-index: 3; }`,
          `.framer-kkSDZ.framer-v-9k9mmv .framer-1esr90y, .framer-kkSDZ.framer-v-9k9mmv .framer-4soasr, .framer-kkSDZ.framer-v-rhrnr5 .framer-1esr90y, .framer-kkSDZ.framer-v-rhrnr5 .framer-4soasr { height: 100%; top: calc(50.00000000000002% - 100% / 2); }`,
          `.framer-kkSDZ.framer-v-rhrnr5.framer-1xq2c1i, .framer-kkSDZ.framer-v-12js91x.framer-1xq2c1i { height: 944px; min-height: unset; width: 390px; }`,
          `.framer-kkSDZ.framer-v-12js91x .framer-1esr90y { height: 104px; top: calc(50.00000000000002% - 104px / 2); }`,
          `.framer-kkSDZ.framer-v-12js91x .framer-4soasr { height: 130px; top: calc(50.00000000000002% - 130px / 2); }`,
        ],
        `framer-kkSDZ`
      )),
      (Mt.displayName = `Hero`),
      (Mt.defaultProps = { height: 800, width: 1200 }),
      A(Mt, {
        variant: {
          options: [`FNNhMD9_a`, `CSx8g5dGD`, `AoRFLNbhz`, `CBqs25r34`],
          optionTitles: [`Desktop/Start`, `Desktop/End`, `Mobile/Start`, `Mobile/End`],
          title: `Variant`,
          type: H.Enum,
        },
        bzGCxZlef: {
          __defaultAssetReference: `data:framer/asset-reference,wPiTvVSrHAk94Tes9APNKlRyKbI.png?originalFilename=image.png&width=1024&height=1024`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,wPiTvVSrHAk94Tes9APNKlRyKbI.png?originalFilename=image.png&width=1024&height=1024`,
          },
          title: `First Image`,
          type: H.ResponsiveImage,
        },
        LFd6Pb2Zf: {
          __defaultAssetReference: `data:framer/asset-reference,hF2JMM2CfWFcpKzEQoV0UbiYIA.png?originalFilename=image.png&preferredSize=auto&width=1024&height=1024`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,hF2JMM2CfWFcpKzEQoV0UbiYIA.png?originalFilename=image.png&preferredSize=auto&width=1024&height=1024`,
          },
          title: `Secondary Image`,
          type: H.ResponsiveImage,
        },
        uD5pBfuSj: {
          __defaultAssetReference: `data:framer/asset-reference,IOJt5fgB3Aq1kSZsd5Ceo1vFVo.png?originalFilename=image.png&preferredSize=auto`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,IOJt5fgB3Aq1kSZsd5Ceo1vFVo.png?originalFilename=image.png&preferredSize=auto`,
            positionX: `68.3%`,
            positionY: `36.4%`,
          },
          title: `Main Image`,
          type: H.ResponsiveImage,
        },
      }),
      L(Mt, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function Pt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ft, It, Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt;
function Jt() {
  return (Jt = e(() => {
    (m(),
      z(),
      T(),
      r(),
      (Ft = k(R(b.div))),
      (It = [`rxbQDmLhq`, `RlDSxqyIz`, `DYtf1whK2`, `ZWmFD3B9X`]),
      (Lt = `framer-amHHE`),
      (Rt = {
        DYtf1whK2: `framer-v-pvz0ku`,
        RlDSxqyIz: `framer-v-13w00g3`,
        rxbQDmLhq: `framer-v-290aa6`,
        ZWmFD3B9X: `framer-v-99nfur`,
      }),
      (zt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Bt = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (Vt = { bounce: 0, delay: 0, duration: 0.5, type: `spring` }),
      (Ht = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (Ut = b.create(a)),
      (Wt = { 1: `rxbQDmLhq`, 2: `RlDSxqyIz`, 3: `DYtf1whK2`, 4: `ZWmFD3B9X` }),
      (Gt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Wt[r.variant] ?? r.variant ?? `rxbQDmLhq`,
      })),
      (Kt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (qt = O(
        /* @__PURE__ */ p(function (e, t) {
          let n = g(null),
            r = t ?? n,
            a = i(),
            { activeLocale: o, setLocale: s } = W(),
            c = q(),
            { style: l, className: u, layoutId: p, variant: m, ...h } = Gt(e),
            {
              baseVariant: _,
              classNames: v,
              clearLoadingGesture: y,
              gestureHandlers: x,
              gestureVariant: S,
              isLoading: C,
              setGestureState: T,
              setVariant: E,
              variants: D,
            } = I({
              cycleOrder: It,
              defaultVariant: `rxbQDmLhq`,
              ref: r,
              variant: m,
              variantClassNames: Rt,
            }),
            O = Kt(e, D),
            k = N(Lt),
            A = () => ![`RlDSxqyIz`, `ZWmFD3B9X`].includes(_),
            j = () => !![`DYtf1whK2`, `ZWmFD3B9X`].includes(_);
          return /*#__PURE__*/ f(w, {
            id: p ?? a,
            children: /*#__PURE__*/ f(Ut, {
              animate: D,
              initial: !1,
              children: /*#__PURE__*/ f(Ht, {
                value: Vt,
                children: /*#__PURE__*/ d(Ft, {
                  ...h,
                  ...x,
                  __framer__presenceAnimate: zt,
                  __framer__presenceInitial: Bt,
                  __perspectiveFX: !1,
                  __smartComponentFX: !0,
                  __targetOpacity: 1,
                  className: N(k, `framer-290aa6`, u, v),
                  "data-framer-appear-id": `290aa6`,
                  "data-framer-name": `1`,
                  layoutDependency: O,
                  layoutId: `rxbQDmLhq`,
                  optimized: !0,
                  ref: r,
                  style: {
                    borderBottomLeftRadius: 5,
                    borderBottomRightRadius: 5,
                    borderTopLeftRadius: 5,
                    borderTopRightRadius: 5,
                    ...l,
                  },
                  ...Pt(
                    {
                      DYtf1whK2: { "data-framer-name": `3` },
                      RlDSxqyIz: { "data-framer-name": `2` },
                      ZWmFD3B9X: { "data-framer-name": `4` },
                    },
                    _,
                    S
                  ),
                  children: [
                    /*#__PURE__*/ f(b.div, {
                      className: `framer-1a4ofd3`,
                      "data-framer-name": `SPACER`,
                      layoutDependency: O,
                      layoutId: `SMnYRNJaS`,
                    }),
                    /*#__PURE__*/ f(b.div, {
                      className: `framer-eau3wt`,
                      "data-framer-name": `SPACER`,
                      layoutDependency: O,
                      layoutId: `d8Efdow0z`,
                    }),
                    A() &&
                      /*#__PURE__*/ f(b.div, {
                        className: `framer-2tf941`,
                        "data-framer-name": `SPACER`,
                        layoutDependency: O,
                        layoutId: `OXYYWT9nZ`,
                      }),
                    A() &&
                      /*#__PURE__*/ f(b.div, {
                        className: `framer-1dn358`,
                        "data-framer-name": `SPACER`,
                        layoutDependency: O,
                        layoutId: `q2hgqjUMv`,
                      }),
                    /*#__PURE__*/ f(U, {
                      background: {
                        alt: `Woman Side Pose`,
                        fit: `fill`,
                        loading: P(
                          (c?.y || 0) +
                            0 +
                            (((c?.height || 230) -
                              0 -
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                0)) /
                              2 +
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1) +
                              0)
                        ),
                        pixelHeight: 1024,
                        pixelWidth: 1024,
                        sizes: c?.width || `100vw`,
                        src: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024`,
                        srcSet: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024 1024w`,
                      },
                      className: `framer-ueg8xt`,
                      "data-framer-name": `Image 1`,
                      layoutDependency: O,
                      layoutId: `rAbW3iQv2`,
                      ...Pt(
                        {
                          DYtf1whK2: {
                            background: {
                              alt: `Woman Side Pose`,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024`,
                              srcSet: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024 1024w`,
                            },
                          },
                          RlDSxqyIz: {
                            background: {
                              alt: `Woman Side Pose`,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 + ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024`,
                              srcSet: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024 1024w`,
                            },
                          },
                          ZWmFD3B9X: {
                            background: {
                              alt: `Woman Side Pose`,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 + ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024`,
                              srcSet: `https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/dK3tm0A9cDUpeSdqhZVUWW9ZdqI.png?width=1024&height=1024 1024w`,
                            },
                          },
                        },
                        _,
                        S
                      ),
                    }),
                    /*#__PURE__*/ f(U, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: P(
                          (c?.y || 0) +
                            0 +
                            (((c?.height || 230) -
                              0 -
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                0)) /
                              2 +
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1) +
                              0)
                        ),
                        pixelHeight: 1152,
                        pixelWidth: 864,
                        sizes: c?.width || `100vw`,
                        src: `https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?width=864&height=1152`,
                        srcSet: `https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?scale-down-to=1024&width=864&height=1152 768w,https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?width=864&height=1152 864w`,
                      },
                      className: `framer-1lygx5d`,
                      "data-framer-name": `Image 2`,
                      layoutDependency: O,
                      layoutId: `LoVDRVnVa`,
                      ...Pt(
                        {
                          DYtf1whK2: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1152,
                              pixelWidth: 864,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?width=864&height=1152`,
                              srcSet: `https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?scale-down-to=1024&width=864&height=1152 768w,https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?width=864&height=1152 864w`,
                            },
                          },
                          RlDSxqyIz: {
                            background: {
                              alt: `Woman B&W`,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1280,
                              pixelWidth: 896,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/4liPP7zsb68Kd2pTB5ogjeosc.png?width=896&height=1280`,
                              srcSet: `https://framerusercontent.com/images/4liPP7zsb68Kd2pTB5ogjeosc.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/4liPP7zsb68Kd2pTB5ogjeosc.png?width=896&height=1280 896w`,
                            },
                          },
                          ZWmFD3B9X: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1152,
                              pixelWidth: 864,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?width=864&height=1152`,
                              srcSet: `https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?scale-down-to=1024&width=864&height=1152 768w,https://framerusercontent.com/images/Z4oPcqnRC4FT9BLlaHxEazAtQ.png?width=864&height=1152 864w`,
                            },
                          },
                        },
                        _,
                        S
                      ),
                    }),
                    /*#__PURE__*/ f(U, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: P(
                          (c?.y || 0) +
                            0 +
                            (((c?.height || 230) -
                              0 -
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                0)) /
                              2 +
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1) +
                              0)
                        ),
                        pixelHeight: 1280,
                        pixelWidth: 896,
                        sizes: c?.width || `100vw`,
                        src: `https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?width=896&height=1280`,
                        srcSet: `https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?width=896&height=1280 896w`,
                      },
                      className: `framer-1m8j1e9`,
                      "data-framer-name": `Image 3`,
                      layoutDependency: O,
                      layoutId: `AYDoU18qT`,
                      ...Pt(
                        {
                          DYtf1whK2: {
                            background: {
                              alt: `African`,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/NOXvGKru4Grm2XLg94CfcrLGTTQ.png?width=1024&height=1024`,
                              srcSet: `https://framerusercontent.com/images/NOXvGKru4Grm2XLg94CfcrLGTTQ.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/NOXvGKru4Grm2XLg94CfcrLGTTQ.png?width=1024&height=1024 1024w`,
                            },
                          },
                          RlDSxqyIz: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1280,
                              pixelWidth: 896,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?width=896&height=1280`,
                              srcSet: `https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?width=896&height=1280 896w`,
                            },
                          },
                          ZWmFD3B9X: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1280,
                              pixelWidth: 896,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?width=896&height=1280`,
                              srcSet: `https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/METjsCzy2138YklB2x1F6Y6qnnA.png?width=896&height=1280 896w`,
                            },
                          },
                        },
                        _,
                        S
                      ),
                    }),
                    /*#__PURE__*/ f(U, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: P(
                          (c?.y || 0) +
                            0 +
                            (((c?.height || 230) -
                              0 -
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                0)) /
                              2 +
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1) +
                              0)
                        ),
                        pixelHeight: 1280,
                        pixelWidth: 896,
                        sizes: c?.width || `100vw`,
                        src: `https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?width=896&height=1280`,
                        srcSet: `https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?width=896&height=1280 896w`,
                      },
                      className: `framer-cr5izb`,
                      "data-framer-name": `Image 4`,
                      layoutDependency: O,
                      layoutId: `Y1LhtOvR8`,
                      ...Pt(
                        {
                          DYtf1whK2: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1280,
                              pixelWidth: 896,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?width=896&height=1280`,
                              srcSet: `https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?width=896&height=1280 896w`,
                            },
                          },
                          RlDSxqyIz: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1280,
                              pixelWidth: 896,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?width=896&height=1280`,
                              srcSet: `https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png?width=896&height=1280 896w`,
                            },
                          },
                          ZWmFD3B9X: {
                            background: {
                              alt: `Man Glare`,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 1024,
                              pixelWidth: 1024,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/CYlChuH7uA3WLy2ArY9UVMPdS0.png?width=1024&height=1024`,
                              srcSet: `https://framerusercontent.com/images/CYlChuH7uA3WLy2ArY9UVMPdS0.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/CYlChuH7uA3WLy2ArY9UVMPdS0.png?width=1024&height=1024 1024w`,
                            },
                          },
                        },
                        _,
                        S
                      ),
                    }),
                    /*#__PURE__*/ f(U, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: P(
                          (c?.y || 0) +
                            0 +
                            (((c?.height || 230) -
                              0 -
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                0)) /
                              2 +
                              (((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1 +
                                ((c?.height || 230) - 0) * 1) +
                              0)
                        ),
                        pixelHeight: 960,
                        pixelWidth: 768,
                        sizes: c?.width || `100vw`,
                        src: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960`,
                        srcSet: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960 768w`,
                      },
                      className: `framer-166j3bo`,
                      "data-framer-name": `Image 5`,
                      layoutDependency: O,
                      layoutId: `ygs3XyHqh`,
                      ...Pt(
                        {
                          DYtf1whK2: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 960,
                              pixelWidth: 768,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960`,
                              srcSet: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960 768w`,
                            },
                          },
                          RlDSxqyIz: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 960,
                              pixelWidth: 768,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960`,
                              srcSet: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960 768w`,
                            },
                          },
                          ZWmFD3B9X: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: P(
                                (c?.y || 0) +
                                  0 +
                                  (((c?.height || 230) -
                                    0 -
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      0)) /
                                    2 +
                                    (((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1 +
                                      ((c?.height || 230) - 0) * 1) +
                                    0)
                              ),
                              pixelHeight: 960,
                              pixelWidth: 768,
                              sizes: c?.width || `100vw`,
                              src: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960`,
                              srcSet: `https://framerusercontent.com/images/tqo25UoLX3yzZX9eWz4sP3BzU.webp?width=768&height=960 768w`,
                            },
                          },
                        },
                        _,
                        S
                      ),
                    }),
                    j() &&
                      /*#__PURE__*/ f(b.div, {
                        className: `framer-5bpb4s`,
                        "data-framer-name": `SPACER`,
                        layoutDependency: O,
                        layoutId: `ADJzzcHPJ`,
                      }),
                    j() &&
                      /*#__PURE__*/ f(b.div, {
                        className: `framer-qut27x`,
                        "data-framer-name": `SPACER`,
                        layoutDependency: O,
                        layoutId: `RvyTxBlzv`,
                      }),
                    j() &&
                      /*#__PURE__*/ f(b.div, {
                        className: `framer-gg7l5b`,
                        "data-framer-name": `SPACER`,
                        layoutDependency: O,
                        layoutId: `vRMZe3_Ox`,
                      }),
                    j() &&
                      /*#__PURE__*/ f(b.div, {
                        className: `framer-1vmuhfn`,
                        "data-framer-name": `SPACER`,
                        layoutDependency: O,
                        layoutId: `rHnZrqYC7`,
                      }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-amHHE.framer-1y1h4sv, .framer-amHHE .framer-1y1h4sv { display: block; }`,
          `.framer-amHHE.framer-290aa6 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 230px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 160px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-amHHE .framer-1a4ofd3, .framer-amHHE .framer-eau3wt, .framer-amHHE .framer-2tf941, .framer-amHHE .framer-1dn358, .framer-amHHE .framer-5bpb4s, .framer-amHHE .framer-qut27x, .framer-amHHE .framer-gg7l5b, .framer-amHHE .framer-1vmuhfn { flex: none; height: 100%; overflow: hidden; pointer-events: none; position: relative; width: 100%; }`,
          `.framer-amHHE .framer-ueg8xt, .framer-amHHE .framer-1lygx5d, .framer-amHHE .framer-1m8j1e9, .framer-amHHE .framer-cr5izb, .framer-amHHE .framer-166j3bo { flex: none; height: 100%; overflow: hidden; position: relative; width: 100%; }`,
        ],
        `framer-amHHE`
      )),
      (qt.displayName = `Image Cursor`),
      (qt.defaultProps = { height: 230, width: 160 }),
      A(qt, {
        variant: {
          options: [`rxbQDmLhq`, `RlDSxqyIz`, `DYtf1whK2`, `ZWmFD3B9X`],
          optionTitles: [`1`, `2`, `3`, `4`],
          title: `Variant`,
          type: H.Enum,
        },
      }),
      L(qt, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
var Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, Z;
function an() {
  return (an = e(() => {
    (m(),
      z(),
      T(),
      r(),
      De(),
      (Yt = `framer-GMxtw`),
      (Xt = { frYmslXQM: `framer-v-1yyffym` }),
      (Zt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Qt = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      ($t = b.create(a)),
      (en = ({ height: e, id: t, title: n, width: r, ...i }) => ({
        ...i,
        GIHL8pMoX: n ?? i.GIHL8pMoX ?? `Visual Concept`,
      })),
      (tn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (nn = /*#__PURE__*/ p(function (e, t) {
        let n = g(null),
          r = t ?? n,
          o = i(),
          { activeLocale: s, setLocale: c } = W();
        q();
        let { style: l, className: u, layoutId: d, variant: p, GIHL8pMoX: m, ...h } = en(e),
          {
            baseVariant: _,
            classNames: v,
            clearLoadingGesture: y,
            gestureHandlers: x,
            gestureVariant: S,
            isLoading: C,
            setGestureState: T,
            setVariant: E,
            variants: O,
          } = I({ defaultVariant: `frYmslXQM`, ref: r, variant: p, variantClassNames: Xt }),
          k = tn(e, O),
          A = N(Yt, Ee);
        return /*#__PURE__*/ f(w, {
          id: d ?? o,
          children: /*#__PURE__*/ f($t, {
            animate: O,
            initial: !1,
            children: /*#__PURE__*/ f(Qt, {
              value: Zt,
              children: /*#__PURE__*/ f(b.div, {
                ...h,
                ...x,
                className: N(A, `framer-1yyffym`, u, v),
                "data-border": !0,
                "data-framer-name": `Default`,
                layoutDependency: k,
                layoutId: `frYmslXQM`,
                ref: r,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                  borderBottomLeftRadius: 100,
                  borderBottomRightRadius: 100,
                  borderTopLeftRadius: 100,
                  borderTopRightRadius: 100,
                  ...l,
                },
                children: /*#__PURE__*/ f(D, {
                  __fromCanvasComponent: !0,
                  children: /*#__PURE__*/ f(a, {
                    children: /*#__PURE__*/ f(b.p, {
                      className: `framer-styles-preset-1mtxq02`,
                      "data-styles-preset": `xQfEv3sH0`,
                      style: {
                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10)))`,
                      },
                      children: `Visual Concept`,
                    }),
                  }),
                  className: `framer-1rj7lkc`,
                  "data-framer-name": `More about me`,
                  fonts: [`Inter`],
                  layoutDependency: k,
                  layoutId: `mD1d7HN8s`,
                  style: {
                    "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                    "--framer-paragraph-spacing": `0px`,
                  },
                  text: m,
                  verticalAlignment: `top`,
                  withExternalLayout: !0,
                }),
              }),
            }),
          }),
        });
      })),
      (rn = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-GMxtw.framer-1vg4i6i, .framer-GMxtw .framer-1vg4i6i { display: block; }`,
        `.framer-GMxtw.framer-1yyffym { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 2px 12px 2px 12px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-GMxtw .framer-1rj7lkc { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...ye,
        `.framer-GMxtw[data-border="true"]::after, .framer-GMxtw [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }`,
      ]),
      (Z = O(nn, rn, `framer-GMxtw`)),
      (Z.displayName = `Feature`),
      (Z.defaultProps = { height: 26, width: 107 }),
      A(Z, {
        GIHL8pMoX: {
          defaultValue: `Visual Concept`,
          displayTextArea: !1,
          title: `Title`,
          type: H.String,
        },
      }),
      L(
        Z,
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
          ...M(Te),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function on(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var sn, cn, ln, un, dn, fn, pn, mn, hn, gn, _n, vn, yn, bn, xn, Sn, Cn, wn;
function Tn() {
  return (Tn = e(() => {
    (m(),
      z(),
      T(),
      r(),
      be(),
      _e(),
      an(),
      (sn = R(D)),
      (cn = j(Z)),
      (ln = R(b.div)),
      (un = [`axN0is1NP`, `CDi5v80XY`]),
      (dn = `framer-viW8e`),
      (fn = { axN0is1NP: `framer-v-6h75xn`, CDi5v80XY: `framer-v-1in8hc1` }),
      (pn = {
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
      (mn = { damping: 20, delay: 0, mass: 2, stiffness: 120, type: `spring` }),
      (hn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (gn = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (_n = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (vn = b.create(a)),
      (yn = { Desktop: `axN0is1NP`, Mobile: `CDi5v80XY` }),
      (bn = ({
        bodyText: e,
        feature1: t,
        feature2: n,
        feature3: r,
        feature4: i,
        feature5: a,
        feature6: o,
        height: s,
        id: c,
        rollNo: l,
        service: u,
        width: d,
        ...f
      }) => ({
        ...f,
        bGkBZIVtS:
          e ??
          f.bGkBZIVtS ??
          `We guide every visual decision from start to finish, ensuring clarity, emotion, and impact across every touchpoint.`,
        c3i0_qJK1: a ?? f.c3i0_qJK1 ?? `Photography Guidance`,
        CfAAh_tmR: t ?? f.CfAAh_tmR ?? `Visual Concept`,
        hQaIT36m6: o ?? f.hQaIT36m6 ?? `Visual Consistency`,
        mm2TadyHO: l ?? f.mm2TadyHO ?? `01`,
        Pbe6da3x3: u ?? f.Pbe6da3x3 ?? `Art Direction`,
        T8OHKHHDO: n ?? f.T8OHKHHDO ?? `Style Development`,
        variant: yn[f.variant] ?? f.variant ?? `axN0is1NP`,
        vNyGjxSDH: r ?? f.vNyGjxSDH ?? `Campaign Art`,
        ysnRgzmmo: i ?? f.ysnRgzmmo ?? `Creative Direction`,
      })),
      (xn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Sn = /*#__PURE__*/ p(function (e, t) {
        let n = g(null),
          r = t ?? n,
          o = i(),
          { activeLocale: s, setLocale: c } = W(),
          l = q(),
          {
            style: u,
            className: p,
            layoutId: m,
            variant: h,
            mm2TadyHO: _,
            Pbe6da3x3: v,
            bGkBZIVtS: y,
            CfAAh_tmR: x,
            T8OHKHHDO: S,
            vNyGjxSDH: C,
            ysnRgzmmo: T,
            c3i0_qJK1: E,
            hQaIT36m6: O,
            ...k
          } = bn(e),
          {
            baseVariant: A,
            classNames: j,
            clearLoadingGesture: M,
            gestureHandlers: P,
            gestureVariant: F,
            isLoading: L,
            setGestureState: R,
            setVariant: z,
            variants: B,
          } = I({
            cycleOrder: un,
            defaultVariant: `axN0is1NP`,
            ref: r,
            variant: h,
            variantClassNames: fn,
          }),
          V = xn(e, B),
          H = N(dn, Se, ve),
          ee = gn(x),
          U = gn(S),
          te = gn(C),
          ne = gn(T),
          re = gn(E),
          ie = gn(O);
        return /*#__PURE__*/ f(w, {
          id: m ?? o,
          children: /*#__PURE__*/ f(vn, {
            animate: B,
            initial: !1,
            children: /*#__PURE__*/ f(_n, {
              value: hn,
              children: /*#__PURE__*/ d(ln, {
                ...k,
                ...P,
                __framer__animate: { transition: mn },
                __framer__animateOnce: !0,
                __framer__enter: pn,
                __framer__styleAppearEffectEnabled: !0,
                __framer__threshold: 0.5,
                __perspectiveFX: !1,
                __smartComponentFX: !0,
                __targetOpacity: 1,
                className: N(H, `framer-6h75xn`, p, j),
                "data-framer-name": `Desktop`,
                layoutDependency: V,
                layoutId: `axN0is1NP`,
                ref: r,
                style: { ...u },
                ...on({ CDi5v80XY: { "data-framer-name": `Mobile` } }, A, F),
                children: [
                  /*#__PURE__*/ f(b.div, {
                    className: `framer-v99c82`,
                    "data-framer-name": `Line`,
                    layoutDependency: V,
                    layoutId: `ZwAgki2Rx`,
                    style: {
                      backgroundColor: `var(--token-4fb4d07f-2ebb-440a-950e-b486fbf04d7b, rgb(43, 43, 43))`,
                    },
                  }),
                  /*#__PURE__*/ d(b.div, {
                    className: `framer-1t8bv3m`,
                    "data-framer-name": `Content`,
                    layoutDependency: V,
                    layoutId: `NrLhwI8_9`,
                    children: [
                      /*#__PURE__*/ d(b.div, {
                        className: `framer-1mj273d`,
                        "data-framer-name": `Left`,
                        layoutDependency: V,
                        layoutId: `fGZvF5asx`,
                        children: [
                          /*#__PURE__*/ f(b.div, {
                            className: `framer-19td7jb`,
                            "data-framer-name": `Roll No`,
                            layoutDependency: V,
                            layoutId: `up7d5drjL`,
                            children: /*#__PURE__*/ f(D, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ f(a, {
                                children: /*#__PURE__*/ f(b.p, {
                                  className: `framer-styles-preset-kz4is`,
                                  "data-styles-preset": `YrK0iTyFl`,
                                  style: {
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                  },
                                  children: `01`,
                                }),
                              }),
                              className: `framer-wqqwwz`,
                              "data-framer-name": `Text`,
                              fonts: [`Inter`],
                              layoutDependency: V,
                              layoutId: `JEhGEoX9E`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                              },
                              text: _,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          }),
                          /*#__PURE__*/ d(b.div, {
                            className: `framer-v45w7n`,
                            layoutDependency: V,
                            layoutId: `vj5lQUVUv`,
                            children: [
                              /*#__PURE__*/ f(D, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ f(a, {
                                  children: /*#__PURE__*/ f(b.p, {
                                    className: `framer-styles-preset-16zkny`,
                                    "data-styles-preset": `dn4SBv53G`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                    },
                                    children: `Art Direction`,
                                  }),
                                }),
                                className: `framer-a58cm6`,
                                "data-framer-name": `Text`,
                                fonts: [`Inter`],
                                layoutDependency: V,
                                layoutId: `rrAIQYzsV`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                  "--framer-paragraph-spacing": `0px`,
                                },
                                text: v,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ f(sn, {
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
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __smartComponentFX: !0,
                                __targetOpacity: 1,
                                children: /*#__PURE__*/ f(a, {
                                  children: /*#__PURE__*/ f(b.p, {
                                    className: `framer-styles-preset-kz4is`,
                                    "data-styles-preset": `YrK0iTyFl`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                    },
                                    children: `We guide every visual decision from start to finish, ensuring clarity, emotion, and impact across every touchpoint.`,
                                  }),
                                }),
                                className: `framer-ju47sn`,
                                "data-framer-name": `Description`,
                                fonts: [`Inter`],
                                layoutDependency: V,
                                layoutId: `zLX4lipV1`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                  "--framer-paragraph-spacing": `0px`,
                                  transformPerspective: 1200,
                                },
                                text: y,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                        ],
                      }),
                      /*#__PURE__*/ d(b.div, {
                        className: `framer-1pegt6c`,
                        "data-framer-name": `Body Text`,
                        layoutDependency: V,
                        layoutId: `VN3NQuaDn`,
                        children: [
                          ee &&
                            /*#__PURE__*/ f(K, {
                              height: 26,
                              ...on(
                                {
                                  CDi5v80XY: {
                                    y:
                                      (l?.y || 0) +
                                      0 +
                                      (((l?.height || 200) - 40 - 344.4) / 2 + 1 + 40) +
                                      0 +
                                      3 +
                                      0,
                                  },
                                },
                                A,
                                F
                              ),
                              children: /*#__PURE__*/ f(J, {
                                className: `framer-x9dj8x-container`,
                                "data-framer-name": `Feature`,
                                layoutDependency: V,
                                layoutId: `Xs1WZsBxW-container`,
                                name: `Feature`,
                                nodeId: `Xs1WZsBxW`,
                                rendersWithMotion: !0,
                                scopeId: `aBd0zgJbC`,
                                children: /*#__PURE__*/ f(Z, {
                                  GIHL8pMoX: x,
                                  height: `100%`,
                                  id: `Xs1WZsBxW`,
                                  layoutId: `Xs1WZsBxW`,
                                  name: `Feature`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          U &&
                            /*#__PURE__*/ f(K, {
                              height: 26,
                              ...on(
                                {
                                  CDi5v80XY: {
                                    y:
                                      (l?.y || 0) +
                                      0 +
                                      (((l?.height || 200) - 40 - 344.4) / 2 + 1 + 40) +
                                      0 +
                                      3 +
                                      0,
                                  },
                                },
                                A,
                                F
                              ),
                              children: /*#__PURE__*/ f(J, {
                                className: `framer-1hv088v-container`,
                                layoutDependency: V,
                                layoutId: `WIdFZhSmF-container`,
                                nodeId: `WIdFZhSmF`,
                                rendersWithMotion: !0,
                                scopeId: `aBd0zgJbC`,
                                children: /*#__PURE__*/ f(Z, {
                                  GIHL8pMoX: S,
                                  height: `100%`,
                                  id: `WIdFZhSmF`,
                                  layoutId: `WIdFZhSmF`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          te &&
                            /*#__PURE__*/ f(K, {
                              height: 26,
                              ...on(
                                {
                                  CDi5v80XY: {
                                    y:
                                      (l?.y || 0) +
                                      0 +
                                      (((l?.height || 200) - 40 - 344.4) / 2 + 1 + 40) +
                                      0 +
                                      3 +
                                      0,
                                  },
                                },
                                A,
                                F
                              ),
                              children: /*#__PURE__*/ f(J, {
                                className: `framer-1bklr09-container`,
                                layoutDependency: V,
                                layoutId: `b4tfXUsBk-container`,
                                nodeId: `b4tfXUsBk`,
                                rendersWithMotion: !0,
                                scopeId: `aBd0zgJbC`,
                                children: /*#__PURE__*/ f(Z, {
                                  GIHL8pMoX: C,
                                  height: `100%`,
                                  id: `b4tfXUsBk`,
                                  layoutId: `b4tfXUsBk`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          ne &&
                            /*#__PURE__*/ f(K, {
                              height: 26,
                              ...on(
                                {
                                  CDi5v80XY: {
                                    y:
                                      (l?.y || 0) +
                                      0 +
                                      (((l?.height || 200) - 40 - 344.4) / 2 + 1 + 40) +
                                      0 +
                                      3 +
                                      0,
                                  },
                                },
                                A,
                                F
                              ),
                              children: /*#__PURE__*/ f(J, {
                                className: `framer-8c5920-container`,
                                layoutDependency: V,
                                layoutId: `fl5wz58BJ-container`,
                                nodeId: `fl5wz58BJ`,
                                rendersWithMotion: !0,
                                scopeId: `aBd0zgJbC`,
                                children: /*#__PURE__*/ f(Z, {
                                  GIHL8pMoX: T,
                                  height: `100%`,
                                  id: `fl5wz58BJ`,
                                  layoutId: `fl5wz58BJ`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          re &&
                            /*#__PURE__*/ f(K, {
                              height: 26,
                              ...on(
                                {
                                  CDi5v80XY: {
                                    y:
                                      (l?.y || 0) +
                                      0 +
                                      (((l?.height || 200) - 40 - 344.4) / 2 + 1 + 40) +
                                      0 +
                                      3 +
                                      0,
                                  },
                                },
                                A,
                                F
                              ),
                              children: /*#__PURE__*/ f(J, {
                                className: `framer-1k8foe5-container`,
                                layoutDependency: V,
                                layoutId: `KinsJY1QS-container`,
                                nodeId: `KinsJY1QS`,
                                rendersWithMotion: !0,
                                scopeId: `aBd0zgJbC`,
                                children: /*#__PURE__*/ f(Z, {
                                  GIHL8pMoX: E,
                                  height: `100%`,
                                  id: `KinsJY1QS`,
                                  layoutId: `KinsJY1QS`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          ie &&
                            /*#__PURE__*/ f(K, {
                              height: 26,
                              ...on(
                                {
                                  CDi5v80XY: {
                                    y:
                                      (l?.y || 0) +
                                      0 +
                                      (((l?.height || 200) - 40 - 344.4) / 2 + 1 + 40) +
                                      0 +
                                      3 +
                                      0,
                                  },
                                },
                                A,
                                F
                              ),
                              children: /*#__PURE__*/ f(J, {
                                className: `framer-mk82y8-container`,
                                layoutDependency: V,
                                layoutId: `pYhBeFdut-container`,
                                nodeId: `pYhBeFdut`,
                                rendersWithMotion: !0,
                                scopeId: `aBd0zgJbC`,
                                children: /*#__PURE__*/ f(Z, {
                                  GIHL8pMoX: O,
                                  height: `100%`,
                                  id: `pYhBeFdut`,
                                  layoutId: `pYhBeFdut`,
                                  width: `100%`,
                                }),
                              }),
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
      (Cn = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-viW8e.framer-j1omv5, .framer-viW8e .framer-j1omv5 { display: block; }`,
        `.framer-viW8e.framer-6h75xn { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 0px 40px 0px; position: relative; width: 1072px; }`,
        `.framer-viW8e .framer-v99c82 { flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; }`,
        `.framer-viW8e .framer-1t8bv3m { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 70px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-viW8e .framer-1mj273d { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 74px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
        `.framer-viW8e .framer-19td7jb { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; max-width: 30px; overflow: hidden; padding: 3px 0px 0px 0px; position: relative; width: 1px; }`,
        `.framer-viW8e .framer-wqqwwz { -webkit-user-select: none; flex: none; height: auto; pointer-events: auto; position: relative; user-select: none; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-viW8e .framer-v45w7n { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-viW8e .framer-a58cm6 { flex: none; height: auto; max-width: 312px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-viW8e .framer-ju47sn { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-viW8e .framer-1pegt6c { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: wrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 3px 0px 0px 0px; position: relative; width: 1px; }`,
        `.framer-viW8e .framer-x9dj8x-container, .framer-viW8e .framer-1hv088v-container, .framer-viW8e .framer-1bklr09-container, .framer-viW8e .framer-8c5920-container, .framer-viW8e .framer-1k8foe5-container, .framer-viW8e .framer-mk82y8-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-viW8e.framer-v-1in8hc1.framer-6h75xn { width: 390px; }`,
        `.framer-viW8e.framer-v-1in8hc1 .framer-1t8bv3m { align-content: flex-start; align-items: flex-start; gap: 40px; }`,
        `.framer-viW8e.framer-v-1in8hc1 .framer-1mj273d { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 16px; }`,
        `.framer-viW8e.framer-v-1in8hc1 .framer-19td7jb { flex: none; order: 0; width: 100%; }`,
        `.framer-viW8e.framer-v-1in8hc1 .framer-v45w7n { flex: none; order: 1; width: 100%; }`,
        `.framer-viW8e.framer-v-1in8hc1 .framer-1pegt6c { align-content: flex-start; align-items: flex-start; flex-direction: column; }`,
        ...Ce,
        ...xe,
      ]),
      (wn = O(Sn, Cn, `framer-viW8e`)),
      (wn.displayName = `Service Card`),
      (wn.defaultProps = { height: 199, width: 1072 }),
      A(wn, {
        variant: {
          options: [`axN0is1NP`, `CDi5v80XY`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: H.Enum,
        },
        mm2TadyHO: { defaultValue: `01`, displayTextArea: !1, title: `Roll No`, type: H.String },
        Pbe6da3x3: {
          defaultValue: `Art Direction`,
          displayTextArea: !1,
          title: `Service`,
          type: H.String,
        },
        bGkBZIVtS: {
          defaultValue: `We guide every visual decision from start to finish, ensuring clarity, emotion, and impact across every touchpoint.`,
          displayTextArea: !0,
          title: `Body Text`,
          type: H.String,
        },
        CfAAh_tmR: {
          defaultValue: `Visual Concept`,
          displayTextArea: !1,
          title: `Feature 1`,
          type: H.String,
        },
        T8OHKHHDO: {
          defaultValue: `Style Development`,
          displayTextArea: !1,
          title: `Feature 2`,
          type: H.String,
        },
        vNyGjxSDH: {
          defaultValue: `Campaign Art`,
          displayTextArea: !1,
          title: `Feature 3`,
          type: H.String,
        },
        ysnRgzmmo: {
          defaultValue: `Creative Direction`,
          displayTextArea: !1,
          title: `Feature 4`,
          type: H.String,
        },
        c3i0_qJK1: {
          defaultValue: `Photography Guidance`,
          displayTextArea: !1,
          title: `Feature 5`,
          type: H.String,
        },
        hQaIT36m6: {
          defaultValue: `Visual Consistency`,
          displayTextArea: !1,
          title: `Feature 6`,
          type: H.String,
        },
      }),
      L(
        wn,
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
          ...cn,
          ...M(We),
          ...M(Re),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function En(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Dn, On, kn, An, jn, Mn, Nn, Pn, Fn, In, Ln;
function Rn() {
  return (Rn = e(() => {
    (m(),
      z(),
      T(),
      r(),
      Tn(),
      (Dn = j(wn)),
      (On = [`mpbuSloB4`, `ahKN7o5Se`, `Yz8m7SK5X`]),
      (kn = `framer-dlJOg`),
      (An = {
        ahKN7o5Se: `framer-v-jn36xm`,
        mpbuSloB4: `framer-v-1drxtwh`,
        Yz8m7SK5X: `framer-v-4ju7vr`,
      }),
      (jn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Mn = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (Nn = b.create(a)),
      (Pn = { Desktop: `mpbuSloB4`, Mobile: `ahKN7o5Se`, Tablet: `Yz8m7SK5X` }),
      (Fn = ({
        cursor1: e,
        cursor2: t,
        cursor3: n,
        cursor4: r,
        height: i,
        id: a,
        width: o,
        ...s
      }) => ({
        ...s,
        h2QFIa86Z: r ?? s.h2QFIa86Z,
        lVTXes8OT: e ?? s.lVTXes8OT,
        nM49zxtOZ: t ?? s.nM49zxtOZ,
        variant: Pn[s.variant] ?? s.variant ?? `mpbuSloB4`,
        wNMx0LJLM: n ?? s.wNMx0LJLM,
      })),
      (In = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ln = O(
        /* @__PURE__ */ p(function (e, t) {
          let n = g(null),
            r = t ?? n,
            a = i(),
            { activeLocale: o, setLocale: s } = W(),
            c = q(),
            {
              style: l,
              className: u,
              layoutId: p,
              variant: m,
              lVTXes8OT: h,
              nM49zxtOZ: _,
              wNMx0LJLM: v,
              h2QFIa86Z: y,
              ...x
            } = Fn(e),
            {
              baseVariant: S,
              classNames: C,
              clearLoadingGesture: T,
              gestureHandlers: E,
              gestureVariant: D,
              isLoading: O,
              setGestureState: k,
              setVariant: A,
              variants: j,
            } = I({
              cycleOrder: On,
              defaultVariant: `mpbuSloB4`,
              ref: r,
              variant: m,
              variantClassNames: An,
            }),
            M = In(e, j),
            P = N(kn);
          return /*#__PURE__*/ f(w, {
            id: p ?? a,
            children: /*#__PURE__*/ f(Nn, {
              animate: j,
              initial: !1,
              children: /*#__PURE__*/ f(Mn, {
                value: jn,
                children: /*#__PURE__*/ d(b.div, {
                  ...x,
                  ...E,
                  className: N(P, `framer-1drxtwh`, u, C),
                  "data-framer-name": `Desktop`,
                  layoutDependency: M,
                  layoutId: `mpbuSloB4`,
                  ref: r,
                  style: { ...l },
                  ...En(
                    {
                      ahKN7o5Se: { "data-framer-name": `Mobile` },
                      Yz8m7SK5X: { "data-framer-name": `Tablet` },
                    },
                    S,
                    D
                  ),
                  children: [
                    /*#__PURE__*/ f(K, {
                      height: 199,
                      width: `calc(${c?.width || `100vw`} - 48px)`,
                      y: (c?.y || 0) + 0 + (((c?.height || 781) - 0 - 832) / 2 + 0 + 0),
                      ...En(
                        {
                          ahKN7o5Se: {
                            width: c?.width || `100vw`,
                            y: (c?.y || 0) + 0 + (((c?.height || 1394.5) - 0 - 832) / 2 + 0 + 0),
                          },
                          Yz8m7SK5X: {
                            y: (c?.y || 0) + 0 + (((c?.height || 937.5) - 0 - 832) / 2 + 0 + 0),
                          },
                        },
                        S,
                        D
                      ),
                      children: /*#__PURE__*/ f(J, {
                        className: `framer-ayle3-container`,
                        "data-framer-cursor": h,
                        layoutDependency: M,
                        layoutId: `rKkNlbZum-container`,
                        nodeId: `rKkNlbZum`,
                        rendersWithMotion: !0,
                        scopeId: `o6Cl_f_CT`,
                        children: /*#__PURE__*/ f(wn, {
                          bGkBZIVtS: `Creative and cohesive art direction that defines your brand’s visual story. We craft impactful aesthetics that capture attention and inspire engagement.`,
                          c3i0_qJK1: `Photography`,
                          CfAAh_tmR: `Visual Concept`,
                          height: `100%`,
                          hQaIT36m6: `Visual Consistency`,
                          id: `rKkNlbZum`,
                          layoutId: `rKkNlbZum`,
                          mm2TadyHO: `01`,
                          Pbe6da3x3: `Art Direction`,
                          style: { width: `100%` },
                          T8OHKHHDO: `Style Development`,
                          variant: `axN0is1NP`,
                          vNyGjxSDH: `Campaign Art`,
                          width: `100%`,
                          ysnRgzmmo: `Creative Direction`,
                          ...En({ ahKN7o5Se: { variant: `CDi5v80XY` } }, S, D),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ f(K, {
                      height: 199,
                      width: `calc(${c?.width || `100vw`} - 48px)`,
                      y: (c?.y || 0) + 0 + (((c?.height || 781) - 0 - 832) / 2 + 199 + 12),
                      ...En(
                        {
                          ahKN7o5Se: {
                            width: c?.width || `100vw`,
                            y: (c?.y || 0) + 0 + (((c?.height || 1394.5) - 0 - 832) / 2 + 199 + 12),
                          },
                          Yz8m7SK5X: {
                            y: (c?.y || 0) + 0 + (((c?.height || 937.5) - 0 - 832) / 2 + 199 + 12),
                          },
                        },
                        S,
                        D
                      ),
                      children: /*#__PURE__*/ f(J, {
                        className: `framer-mm4un8-container`,
                        "data-framer-cursor": _,
                        layoutDependency: M,
                        layoutId: `HVwv9kXs_-container`,
                        nodeId: `HVwv9kXs_`,
                        rendersWithMotion: !0,
                        scopeId: `o6Cl_f_CT`,
                        children: /*#__PURE__*/ f(wn, {
                          bGkBZIVtS: `Distinctive branding that reflects your core values and connects with your audience. From logo to color palette, we shape a consistent and memorable identity.`,
                          c3i0_qJK1: `Transitions`,
                          CfAAh_tmR: `Animation Strategy`,
                          height: `100%`,
                          hQaIT36m6: `Sound Design`,
                          id: `HVwv9kXs_`,
                          layoutId: `HVwv9kXs_`,
                          mm2TadyHO: `02`,
                          Pbe6da3x3: `Brand Identity`,
                          style: { width: `100%` },
                          T8OHKHHDO: `Storyboarding`,
                          variant: `axN0is1NP`,
                          vNyGjxSDH: `2D / 3D Motion`,
                          width: `100%`,
                          ysnRgzmmo: `Visual Effects`,
                          ...En({ ahKN7o5Se: { variant: `CDi5v80XY` } }, S, D),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ f(K, {
                      height: 199,
                      width: `calc(${c?.width || `100vw`} - 48px)`,
                      y: (c?.y || 0) + 0 + (((c?.height || 781) - 0 - 832) / 2 + 398 + 24),
                      ...En(
                        {
                          ahKN7o5Se: {
                            width: c?.width || `100vw`,
                            y: (c?.y || 0) + 0 + (((c?.height || 1394.5) - 0 - 832) / 2 + 398 + 24),
                          },
                          Yz8m7SK5X: {
                            y: (c?.y || 0) + 0 + (((c?.height || 937.5) - 0 - 832) / 2 + 398 + 24),
                          },
                        },
                        S,
                        D
                      ),
                      children: /*#__PURE__*/ f(J, {
                        className: `framer-15criff-container`,
                        "data-framer-cursor": v,
                        layoutDependency: M,
                        layoutId: `yFhglGVeW-container`,
                        nodeId: `yFhglGVeW`,
                        rendersWithMotion: !0,
                        scopeId: `o6Cl_f_CT`,
                        children: /*#__PURE__*/ f(wn, {
                          bGkBZIVtS: `Dynamic motion design that adds life and emotion to your visuals. We guide movement and rhythm to create immersive, story-driven experiences.`,
                          c3i0_qJK1: `Photography`,
                          CfAAh_tmR: `Visual Concept`,
                          height: `100%`,
                          hQaIT36m6: `Visual Consistency`,
                          id: `yFhglGVeW`,
                          layoutId: `yFhglGVeW`,
                          mm2TadyHO: `03`,
                          Pbe6da3x3: `Motion Direction`,
                          style: { width: `100%` },
                          T8OHKHHDO: `Style Development`,
                          variant: `axN0is1NP`,
                          vNyGjxSDH: `Campaign Art`,
                          width: `100%`,
                          ysnRgzmmo: `Creative Direction`,
                          ...En({ ahKN7o5Se: { variant: `CDi5v80XY` } }, S, D),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ f(K, {
                      height: 199,
                      width: `calc(${c?.width || `100vw`} - 48px)`,
                      y: (c?.y || 0) + 0 + (((c?.height || 781) - 0 - 832) / 2 + 597 + 36),
                      ...En(
                        {
                          ahKN7o5Se: {
                            width: c?.width || `100vw`,
                            y: (c?.y || 0) + 0 + (((c?.height || 1394.5) - 0 - 832) / 2 + 597 + 36),
                          },
                          Yz8m7SK5X: {
                            y: (c?.y || 0) + 0 + (((c?.height || 937.5) - 0 - 832) / 2 + 597 + 36),
                          },
                        },
                        S,
                        D
                      ),
                      children: /*#__PURE__*/ f(J, {
                        className: `framer-jxt4r1-container`,
                        "data-framer-cursor": y,
                        layoutDependency: M,
                        layoutId: `R_f_tnxEs-container`,
                        nodeId: `R_f_tnxEs`,
                        rendersWithMotion: !0,
                        scopeId: `o6Cl_f_CT`,
                        children: /*#__PURE__*/ f(wn, {
                          bGkBZIVtS: `Modern, responsive, and high-performance Framer websites built to impress. Designed for seamless interaction, speed, and conversion.`,
                          c3i0_qJK1: `Performance Tuning`,
                          CfAAh_tmR: `Responsive Design`,
                          height: `100%`,
                          hQaIT36m6: `User Experience`,
                          id: `R_f_tnxEs`,
                          layoutId: `R_f_tnxEs`,
                          mm2TadyHO: `04`,
                          Pbe6da3x3: `Framer Sites`,
                          style: { width: `100%` },
                          T8OHKHHDO: `Interactive Layouts`,
                          variant: `axN0is1NP`,
                          vNyGjxSDH: `CMS Integration`,
                          width: `100%`,
                          ysnRgzmmo: `SEO Optimization`,
                          ...En({ ahKN7o5Se: { variant: `CDi5v80XY` } }, S, D),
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
          `.framer-dlJOg.framer-3vk1ge, .framer-dlJOg .framer-3vk1ge { display: block; }`,
          `.framer-dlJOg.framer-1drxtwh { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 24px 0px 24px; position: relative; width: 1072px; }`,
          `.framer-dlJOg .framer-ayle3-container, .framer-dlJOg .framer-mm4un8-container, .framer-dlJOg .framer-15criff-container, .framer-dlJOg .framer-jxt4r1-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-dlJOg.framer-v-jn36xm.framer-1drxtwh { padding: 0px; width: 342px; }`,
          `.framer-dlJOg.framer-v-jn36xm .framer-ayle3-container { order: 0; }`,
          `.framer-dlJOg.framer-v-jn36xm .framer-mm4un8-container { order: 1; }`,
          `.framer-dlJOg.framer-v-jn36xm .framer-15criff-container { order: 2; }`,
          `.framer-dlJOg.framer-v-jn36xm .framer-jxt4r1-container { order: 3; }`,
          `.framer-dlJOg.framer-v-4ju7vr.framer-1drxtwh { width: 810px; }`,
        ],
        `framer-dlJOg`
      )),
      (Ln.displayName = `Service List`),
      (Ln.defaultProps = { height: 781, width: 1072 }),
      A(Ln, {
        variant: {
          options: [`mpbuSloB4`, `ahKN7o5Se`, `Yz8m7SK5X`],
          optionTitles: [`Desktop`, `Mobile`, `Tablet`],
          title: `Variant`,
          type: H.Enum,
        },
        lVTXes8OT: { title: `Cursor 1`, type: H.CustomCursor },
        nM49zxtOZ: { title: `Cursor 2`, type: H.CustomCursor },
        wNMx0LJLM: { title: `Cursor 3`, type: H.CustomCursor },
        h2QFIa86Z: { title: `Cursor 4`, type: H.CustomCursor },
      }),
      L(Ln, [{ explicitInter: !0, fonts: [] }, ...Dn], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function zn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Bn, Vn, Hn, Un, Wn, Gn, Kn, qn, Jn, Yn, Xn;
function Zn() {
  return (Zn = e(() => {
    (m(),
      z(),
      T(),
      r(),
      (Bn = [`rwVy46cSw`, `fXz2uPEpF`, `SUjh3_MZT`, `ftDlrfWhC`, `HLsNJgaQm`]),
      (Vn = `framer-hwOCh`),
      (Hn = {
        ftDlrfWhC: `framer-v-16lilzz`,
        fXz2uPEpF: `framer-v-1hygnvo`,
        HLsNJgaQm: `framer-v-16xxkdx`,
        rwVy46cSw: `framer-v-1xdqqfc`,
        SUjh3_MZT: `framer-v-1yrjcwm`,
      }),
      (Un = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Wn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Gn = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (Kn = {
        "Image 1": `rwVy46cSw`,
        "Image 2": `fXz2uPEpF`,
        "Image 3": `SUjh3_MZT`,
        "Image 4": `ftDlrfWhC`,
        "Image 5": `HLsNJgaQm`,
      }),
      (qn = b.create(a)),
      (Jn = ({
        height: e,
        id: t,
        image1: n,
        image2: r,
        image3: i,
        image4: a,
        image5: o,
        width: s,
        ...c
      }) => ({
        ...c,
        bNIxmSYTX: n ??
          c.bNIxmSYTX ?? {
            alt: ``,
            pixelHeight: 1280,
            pixelWidth: 896,
            src: `https://framerusercontent.com/images/kDDFdQi11eufzZl2QNW6DZQPHc.png?width=896&height=1280`,
            srcSet: `https://framerusercontent.com/images/kDDFdQi11eufzZl2QNW6DZQPHc.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/kDDFdQi11eufzZl2QNW6DZQPHc.png?width=896&height=1280 896w`,
          },
        CXo7fyVBS: r ??
          c.CXo7fyVBS ?? {
            alt: ``,
            pixelHeight: 1408,
            pixelWidth: 768,
            src: `https://framerusercontent.com/images/opHG6G3XXBPn4u7fJmN9pqpI.png?width=768&height=1408`,
            srcSet: `https://framerusercontent.com/images/opHG6G3XXBPn4u7fJmN9pqpI.png?scale-down-to=1024&width=768&height=1408 558w,https://framerusercontent.com/images/opHG6G3XXBPn4u7fJmN9pqpI.png?width=768&height=1408 768w`,
          },
        Hu6fn5bt1: a ??
          c.Hu6fn5bt1 ?? {
            alt: ``,
            pixelHeight: 1280,
            pixelWidth: 896,
            src: `https://framerusercontent.com/images/8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?width=896&height=1280`,
            srcSet: `https://framerusercontent.com/images/8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?width=896&height=1280 896w`,
          },
        UhE81XPkg: o ??
          c.UhE81XPkg ?? {
            alt: ``,
            pixelHeight: 1280,
            pixelWidth: 896,
            src: `https://framerusercontent.com/images/My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?width=896&height=1280`,
            srcSet: `https://framerusercontent.com/images/My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?width=896&height=1280 896w`,
          },
        variant: Kn[c.variant] ?? c.variant ?? `rwVy46cSw`,
        YzLWPJL0x: i ??
          c.YzLWPJL0x ?? {
            alt: ``,
            pixelHeight: 1280,
            pixelWidth: 896,
            src: `https://framerusercontent.com/images/uEuzLmHidyU1NDRflf2P1Y4ylsY.png?width=896&height=1280`,
            srcSet: `https://framerusercontent.com/images/uEuzLmHidyU1NDRflf2P1Y4ylsY.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/uEuzLmHidyU1NDRflf2P1Y4ylsY.png?width=896&height=1280 896w`,
          },
      })),
      (Yn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Xn = O(
        /* @__PURE__ */ p(function (e, t) {
          let n = g(null),
            r = t ?? n,
            a = i(),
            { activeLocale: o, setLocale: s } = W(),
            c = q(),
            {
              style: l,
              className: u,
              layoutId: d,
              variant: p,
              bNIxmSYTX: m,
              CXo7fyVBS: h,
              YzLWPJL0x: _,
              Hu6fn5bt1: v,
              UhE81XPkg: y,
              ...b
            } = Jn(e),
            {
              baseVariant: x,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: T,
              gestureVariant: E,
              isLoading: D,
              setGestureState: O,
              setVariant: k,
              variants: A,
            } = I({
              cycleOrder: Bn,
              defaultVariant: `rwVy46cSw`,
              ref: r,
              variant: p,
              variantClassNames: Hn,
            }),
            j = Yn(e, A),
            M = [],
            { activeVariantCallback: F, delay: L } = ce(x),
            R = F(async (...e) => {
              await L(() => k(`fXz2uPEpF`, !0), 1e3);
            }),
            z = N(Vn, ...M),
            B = F(async (...e) => {
              await L(() => k(`SUjh3_MZT`, !0), 1e3);
            }),
            H = F(async (...e) => {
              await L(() => k(`ftDlrfWhC`, !0), 1e3);
            }),
            ee = F(async (...e) => {
              await L(() => k(`HLsNJgaQm`, !0), 1e3);
            }),
            te = F(async (...e) => {
              await L(() => k(`rwVy46cSw`, !0), 1e3);
            });
          return (
            V(x, { default: R, ftDlrfWhC: ee, fXz2uPEpF: B, HLsNJgaQm: te, SUjh3_MZT: H }),
            /*#__PURE__*/ f(w, {
              id: d ?? a,
              children: /*#__PURE__*/ f(qn, {
                animate: A,
                initial: !1,
                children: /*#__PURE__*/ f(Gn, {
                  value: Wn,
                  children: /*#__PURE__*/ f(U, {
                    ...b,
                    ...T,
                    background: {
                      alt: ``,
                      fit: `fill`,
                      loading: P(c?.y || 0),
                      sizes: c?.width || `100vw`,
                      ...Un(m),
                    },
                    className: N(z, `framer-1xdqqfc`, u, S),
                    "data-framer-name": `Image 1`,
                    "data-highlight": !0,
                    layoutDependency: j,
                    layoutId: `rwVy46cSw`,
                    ref: r,
                    style: {
                      borderBottomLeftRadius: 4,
                      borderBottomRightRadius: 4,
                      borderTopLeftRadius: 4,
                      borderTopRightRadius: 4,
                      ...l,
                    },
                    ...zn(
                      {
                        ftDlrfWhC: {
                          "data-framer-name": `Image 4`,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: P(c?.y || 0),
                            pixelHeight: 1280,
                            pixelWidth: 896,
                            sizes: c?.width || `100vw`,
                            ...Un(v),
                          },
                        },
                        fXz2uPEpF: {
                          "data-framer-name": `Image 2`,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: P(c?.y || 0),
                            pixelHeight: 1408,
                            pixelWidth: 768,
                            sizes: c?.width || `100vw`,
                            ...Un(h),
                          },
                        },
                        HLsNJgaQm: {
                          "data-framer-name": `Image 5`,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: P(c?.y || 0),
                            pixelHeight: 1280,
                            pixelWidth: 896,
                            sizes: c?.width || `100vw`,
                            ...Un(y),
                          },
                        },
                        SUjh3_MZT: {
                          "data-framer-name": `Image 3`,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: P(c?.y || 0),
                            pixelHeight: 1280,
                            pixelWidth: 896,
                            sizes: c?.width || `100vw`,
                            ...Un(_),
                          },
                        },
                      },
                      x,
                      E
                    ),
                  }),
                }),
              }),
            })
          );
        }),
        [
          `.framer-hwOCh.framer-xaj5yg, .framer-hwOCh .framer-xaj5yg { display: block; }`,
          `.framer-hwOCh.framer-1xdqqfc { height: 560px; position: relative; width: 400px; }`,
        ],
        `framer-hwOCh`
      )),
      (Xn.displayName = `Image Loop Card2`),
      (Xn.defaultProps = { height: 560, width: 400 }),
      A(Xn, {
        variant: {
          options: [`rwVy46cSw`, `fXz2uPEpF`, `SUjh3_MZT`, `ftDlrfWhC`, `HLsNJgaQm`],
          optionTitles: [`Image 1`, `Image 2`, `Image 3`, `Image 4`, `Image 5`],
          title: `Variant`,
          type: H.Enum,
        },
        bNIxmSYTX: {
          __defaultAssetReference: `data:framer/asset-reference,kDDFdQi11eufzZl2QNW6DZQPHc.png?originalFilename=porsche-1920x-q72.png&preferredSize=auto`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,kDDFdQi11eufzZl2QNW6DZQPHc.png?originalFilename=porsche-1920x-q72.png&preferredSize=auto`,
          },
          title: `Image 1`,
          type: H.ResponsiveImage,
        },
        CXo7fyVBS: {
          __defaultAssetReference: `data:framer/asset-reference,opHG6G3XXBPn4u7fJmN9pqpI.png?originalFilename=visualelectric-1743070022280.png&preferredSize=auto`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,opHG6G3XXBPn4u7fJmN9pqpI.png?originalFilename=visualelectric-1743070022280.png&preferredSize=auto`,
          },
          title: `Image 2`,
          type: H.ResponsiveImage,
        },
        YzLWPJL0x: {
          __defaultAssetReference: `data:framer/asset-reference,uEuzLmHidyU1NDRflf2P1Y4ylsY.png?originalFilename=visualelectric-1743151990833.png&preferredSize=auto`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,uEuzLmHidyU1NDRflf2P1Y4ylsY.png?originalFilename=visualelectric-1743151990833.png&preferredSize=auto`,
          },
          title: `Image 3`,
          type: H.ResponsiveImage,
        },
        Hu6fn5bt1: {
          __defaultAssetReference: `data:framer/asset-reference,8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?originalFilename=visualelectric-1743060486232.png&preferredSize=auto`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?originalFilename=visualelectric-1743060486232.png&preferredSize=auto`,
          },
          title: `Image 4`,
          type: H.ResponsiveImage,
        },
        UhE81XPkg: {
          __defaultAssetReference: `data:framer/asset-reference,My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?originalFilename=visualelectric-1740465449258.png&preferredSize=auto`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?originalFilename=visualelectric-1740465449258.png&preferredSize=auto`,
          },
          title: `Image 5`,
          type: H.ResponsiveImage,
        },
      }),
      L(Xn, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function Qn({ direction: e, style: t }) {
  let n = ae.current() === ae.canvas,
    r = g(null),
    i = g(),
    a = e === `vertical` || e === `both`,
    o = e === `horizontal` || e === `both`;
  return (
    c(() => {
      if (n) return;
      let e = r.current?.parentElement?.parentElement;
      if (!e) return;
      let t = e.parentElement;
      if (!t) return;
      let s = () => {
        let n = e.getBoundingClientRect();
        (o && (t.style.width = `${n.width}px`),
          a && (t.style.height = `${n.height}px`),
          (i.current = requestAnimationFrame(s)));
      };
      return (
        (i.current = requestAnimationFrame(s)),
        () => {
          (i.current && cancelAnimationFrame(i.current),
            t && (o && (t.style.width = ``), a && (t.style.height = ``)));
        }
      );
    }, [e]),
    /*#__PURE__*/ f(`div`, { ref: r, style: { ...t } })
  );
}
function $n() {
  return ($n = e(() => {
    (m(),
      z(),
      r(),
      (Qn.displayName = `Layout Jump Preventer`),
      A(Qn, {
        direction: {
          type: H.Enum,
          defaultValue: `vertical`,
          options: [`vertical`, `horizontal`, `both`],
          optionTitles: [`Vertical`, `Horizontal`, `Both`],
          displaySegmentedControl: !0,
          segmentedControlDirection: `vertical`,
          optionIcons: [`direction-vertical`, `direction-horizontal`, `direction-all`],
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }));
  }))();
}
function er(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, gr, _r, Q;
function vr() {
  return (vr = e(() => {
    (m(),
      z(),
      T(),
      r(),
      $n(),
      we(),
      be(),
      _e(),
      (tr = j(He)),
      (nr = j(Qn)),
      (rr = R(b.div)),
      (ir = [`F5p6SAOd2`, `f_jFP5Z0z`, `kfU0UQk2c`, `MP8V106Sh`]),
      (ar = `framer-7Q0L4`),
      (or = {
        f_jFP5Z0z: `framer-v-17irmdb`,
        F5p6SAOd2: `framer-v-1hevw5c`,
        kfU0UQk2c: `framer-v-6nt9hp`,
        MP8V106Sh: `framer-v-1ur97tc`,
      }),
      (sr = {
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
      (cr = { damping: 20, delay: 0, mass: 2, stiffness: 120, type: `spring` }),
      (lr = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ur = (e, t) => `translateX(-50%) ${t}`),
      (dr = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (fr = b.create(a)),
      (pr = {
        "Desktop (Closed)": `F5p6SAOd2`,
        "Mobile (Closed)": `kfU0UQk2c`,
        Desktop: `f_jFP5Z0z`,
        Mobile: `MP8V106Sh`,
      }),
      (mr = ({
        answer: e,
        fill: t,
        height: n,
        id: r,
        lineTopVisibiity: i,
        question: a,
        width: o,
        ...s
      }) => ({
        ...s,
        CAMoD9Z8N: a ?? s.CAMoD9Z8N ?? `What industries do you specialize in?`,
        ejE4iIxQg: i ?? s.ejE4iIxQg ?? !0,
        nkgOxRUtD:
          t ??
          s.nkgOxRUtD ??
          `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
        rz_T6n7XM:
          e ??
          s.rz_T6n7XM ??
          `I have experience working across various industries including but not limited to technology, healthcare, fashion, hospitality, and non-profit organizations.`,
        variant: pr[s.variant] ?? s.variant ?? `F5p6SAOd2`,
      })),
      (hr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (gr = /*#__PURE__*/ p(function (e, t) {
        let n = g(null),
          r = t ?? n,
          o = i(),
          { activeLocale: s, setLocale: c } = W();
        q();
        let {
            style: l,
            className: u,
            layoutId: p,
            variant: m,
            CAMoD9Z8N: h,
            rz_T6n7XM: _,
            ejE4iIxQg: v,
            nkgOxRUtD: y,
            ...x
          } = mr(e),
          {
            baseVariant: S,
            classNames: C,
            clearLoadingGesture: T,
            gestureHandlers: E,
            gestureVariant: O,
            isLoading: k,
            setGestureState: A,
            setVariant: j,
            variants: M,
          } = I({
            cycleOrder: ir,
            defaultVariant: `F5p6SAOd2`,
            ref: r,
            variant: m,
            variantClassNames: or,
          }),
          P = hr(e, M),
          { activeVariantCallback: F, delay: L } = ce(S),
          R = F(async (...e) => {
            (A({ isPressed: !1 }), j(`f_jFP5Z0z`));
          }),
          z = F(async (...e) => {
            (A({ isPressed: !1 }), j(`F5p6SAOd2`));
          }),
          B = F(async (...e) => {
            (A({ isPressed: !1 }), j(`MP8V106Sh`));
          }),
          V = F(async (...e) => {
            (A({ isPressed: !1 }), j(`kfU0UQk2c`));
          }),
          H = N(ar, ve, Se),
          ee = () => ![`f_jFP5Z0z`, `MP8V106Sh`].includes(S),
          U = (e) => S !== `f_jFP5Z0z` || e;
        return /*#__PURE__*/ f(w, {
          id: p ?? o,
          children: /*#__PURE__*/ f(fr, {
            animate: M,
            initial: !1,
            children: /*#__PURE__*/ f(dr, {
              value: lr,
              children: /*#__PURE__*/ d(rr, {
                ...x,
                ...E,
                __framer__animate: { transition: cr },
                __framer__animateOnce: !0,
                __framer__enter: sr,
                __framer__styleAppearEffectEnabled: !0,
                __framer__threshold: 0.5,
                __perspectiveFX: !1,
                __smartComponentFX: !0,
                __targetOpacity: 1,
                className: N(H, `framer-1hevw5c`, u, C),
                "data-framer-name": `Desktop (Closed)`,
                "data-highlight": !0,
                layoutDependency: P,
                layoutId: `F5p6SAOd2`,
                onTap: R,
                ref: r,
                style: { ...l },
                ...er(
                  {
                    f_jFP5Z0z: { "data-framer-name": `Desktop`, onTap: z },
                    kfU0UQk2c: { "data-framer-name": `Mobile (Closed)`, onTap: B },
                    MP8V106Sh: { "data-framer-name": `Mobile`, onTap: V },
                  },
                  S,
                  O
                ),
                children: [
                  /*#__PURE__*/ d(b.div, {
                    className: `framer-fr1ldo`,
                    "data-framer-name": `Content`,
                    layoutDependency: P,
                    layoutId: `ir_fRHvfy`,
                    children: [
                      /*#__PURE__*/ d(b.div, {
                        className: `framer-blzle6`,
                        "data-framer-name": `Q/A`,
                        layoutDependency: P,
                        layoutId: `lEBTtDXj3`,
                        children: [
                          /*#__PURE__*/ f(D, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ f(a, {
                              children: /*#__PURE__*/ f(b.p, {
                                className: `framer-styles-preset-16zkny`,
                                "data-styles-preset": `dn4SBv53G`,
                                children: `What industries do you specialize in?`,
                              }),
                            }),
                            className: `framer-1lux131`,
                            "data-framer-name": `Question`,
                            fonts: [`Inter`],
                            layoutDependency: P,
                            layoutId: `XVQVTaxZb`,
                            style: { "--framer-paragraph-spacing": `0px` },
                            text: h,
                            variants: {
                              f_jFP5Z0z: {
                                "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...er(
                              {
                                f_jFP5Z0z: {
                                  children: /*#__PURE__*/ f(a, {
                                    children: /*#__PURE__*/ f(b.p, {
                                      className: `framer-styles-preset-16zkny`,
                                      "data-styles-preset": `dn4SBv53G`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10)))`,
                                      },
                                      children: `What industries do you specialize in?`,
                                    }),
                                  }),
                                  verticalAlignment: `center`,
                                },
                              },
                              S,
                              O
                            ),
                          }),
                          ee() &&
                            /*#__PURE__*/ f(b.div, {
                              className: `framer-1vlehxm`,
                              "data-framer-name": `Answer`,
                              layoutDependency: P,
                              layoutId: `zJ4B4Bi5J`,
                              children: /*#__PURE__*/ f(D, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ f(a, {
                                  children: /*#__PURE__*/ f(b.p, {
                                    className: `framer-styles-preset-kz4is`,
                                    "data-styles-preset": `YrK0iTyFl`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10)))`,
                                    },
                                    children: `I have experience working across various industries including but not limited to technology, healthcare, fashion, hospitality, and non-profit organizations.`,
                                  }),
                                }),
                                className: `framer-1o7i71q`,
                                "data-framer-name": `Text`,
                                fonts: [`Inter`],
                                layoutDependency: P,
                                layoutId: `Z9I8JoyOj`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                  "--framer-paragraph-spacing": `0px`,
                                },
                                text: _,
                                verticalAlignment: `center`,
                                withExternalLayout: !0,
                              }),
                            }),
                        ],
                      }),
                      /*#__PURE__*/ f(b.div, {
                        className: `framer-1jp29oh`,
                        "data-framer-name": `Icon`,
                        layoutDependency: P,
                        layoutId: `XKMPkdUBc`,
                        children: /*#__PURE__*/ f(K, {
                          children: /*#__PURE__*/ f(J, {
                            className: `framer-1vnc54q-container`,
                            isAuthoredByUser: !0,
                            layoutDependency: P,
                            layoutId: `LJ7hSO0AG-container`,
                            nodeId: `LJ7hSO0AG`,
                            rendersWithMotion: !0,
                            scopeId: `OWhYBY12_`,
                            children: /*#__PURE__*/ f(He, {
                              color: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                              height: `100%`,
                              iconSearch: `House`,
                              iconSelection: `Minus`,
                              id: `LJ7hSO0AG`,
                              layoutId: `LJ7hSO0AG`,
                              mirrored: !1,
                              selectByList: !0,
                              style: { height: `100%`, width: `100%` },
                              weight: `bold`,
                              width: `100%`,
                              ...er(
                                {
                                  f_jFP5Z0z: { iconSelection: `Plus` },
                                  MP8V106Sh: { iconSelection: `Plus` },
                                },
                                S,
                                O
                              ),
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ f(K, {
                    children: /*#__PURE__*/ f(J, {
                      className: `framer-ikt4x0-container`,
                      isAuthoredByUser: !0,
                      isModuleExternal: !0,
                      layoutDependency: P,
                      layoutId: `P10Ws96_f-container`,
                      nodeId: `P10Ws96_f`,
                      rendersWithMotion: !0,
                      scopeId: `OWhYBY12_`,
                      transformTemplate: ur,
                      children: /*#__PURE__*/ f(Qn, {
                        direction: `vertical`,
                        height: `100%`,
                        id: `P10Ws96_f`,
                        layoutId: `P10Ws96_f`,
                        width: `100%`,
                      }),
                    }),
                  }),
                  U(v) &&
                    /*#__PURE__*/ f(b.div, {
                      className: `framer-1r5he5x`,
                      "data-framer-name": `Button`,
                      layoutDependency: P,
                      layoutId: `kDYKPQxZv`,
                      style: {
                        backgroundColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                      },
                      variants: { f_jFP5Z0z: { backgroundColor: y } },
                    }),
                ],
              }),
            }),
          }),
        });
      })),
      (_r = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-7Q0L4.framer-1qyg0ei, .framer-7Q0L4 .framer-1qyg0ei { display: block; }`,
        `.framer-7Q0L4.framer-1hevw5c { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 48px 0px 0px 0px; position: relative; width: 740px; }`,
        `.framer-7Q0L4 .framer-fr1ldo { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7Q0L4 .framer-blzle6 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7Q0L4 .framer-1lux131 { flex: none; height: auto; max-width: 470px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-7Q0L4 .framer-1vlehxm { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; max-width: 570px; overflow: hidden; padding: 3px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-7Q0L4 .framer-1o7i71q { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-7Q0L4 .framer-1jp29oh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 3px 0px 0px 0px; position: relative; width: min-content; }`,
        `.framer-7Q0L4 .framer-1vnc54q-container { flex: none; height: 18px; position: relative; width: 18px; }`,
        `.framer-7Q0L4 .framer-ikt4x0-container { flex: none; height: auto; left: 50%; position: absolute; top: 0px; width: auto; z-index: 1; }`,
        `.framer-7Q0L4 .framer-1r5he5x { flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; }`,
        `.framer-7Q0L4.framer-v-17irmdb .framer-fr1ldo, .framer-7Q0L4.framer-v-6nt9hp .framer-fr1ldo { order: 0; }`,
        `.framer-7Q0L4.framer-v-17irmdb .framer-ikt4x0-container, .framer-7Q0L4.framer-v-6nt9hp .framer-ikt4x0-container { order: 1; }`,
        `.framer-7Q0L4.framer-v-17irmdb .framer-1r5he5x, .framer-7Q0L4.framer-v-6nt9hp .framer-1r5he5x { order: 2; }`,
        `.framer-7Q0L4.framer-v-6nt9hp.framer-1hevw5c, .framer-7Q0L4.framer-v-1ur97tc.framer-1hevw5c { padding: 40px 0px 0px 0px; width: 342px; }`,
        ...xe,
        ...Ce,
      ]),
      (Q = O(gr, _r, `framer-7Q0L4`)),
      (Q.displayName = `FAQ Single`),
      (Q.defaultProps = { height: 174, width: 740 }),
      A(Q, {
        variant: {
          options: [`F5p6SAOd2`, `f_jFP5Z0z`, `kfU0UQk2c`, `MP8V106Sh`],
          optionTitles: [`Desktop (Closed)`, `Desktop`, `Mobile (Closed)`, `Mobile`],
          title: `Variant`,
          type: H.Enum,
        },
        CAMoD9Z8N: {
          defaultValue: `What industries do you specialize in?`,
          displayTextArea: !0,
          title: `Question`,
          type: H.String,
        },
        rz_T6n7XM: {
          defaultValue: `I have experience working across various industries including but not limited to technology, healthcare, fashion, hospitality, and non-profit organizations.`,
          displayTextArea: !0,
          title: `Answer`,
          type: H.String,
        },
        ejE4iIxQg: { defaultValue: !0, title: `Line Top Visibiity`, type: H.Boolean },
        nkgOxRUtD: {
          defaultValue: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224)) /* {"name":"Content 40"} */`,
          title: `Fill`,
          type: H.Color,
        },
      }),
      L(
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
          ...tr,
          ...nr,
          ...M(Re),
          ...M(We),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var yr, br;
function xr() {
  return (xr = e(() => {
    (z(),
      (yr = {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      { ...yr },
      (br = {
        onClick: { type: H.EventHandler },
        onMouseEnter: { type: H.EventHandler },
        onMouseLeave: { type: H.EventHandler },
      }),
      H.Number,
      H.Boolean,
      H.String,
      H.Enum);
  }))();
}
function Sr(e, t) {
  return wr(!0, e, t);
}
function Cr(e, t) {
  return wr(!1, e, t);
}
function wr(e, t, n = !0) {
  let r = te();
  c(() => {
    n && r === e && t();
  }, [r]);
}
function Tr() {
  return (Tr = e(() => {
    (z(), r());
  }))();
}
function Er() {
  return (Er = e(() => {
    r();
  }))();
}
function Dr() {
  return (Dr = e(() => {
    z();
  }))();
}
function Or() {
  return (Or = e(() => {
    z();
  }))();
}
function kr() {
  return (kr = e(() => {
    r();
  }))();
}
function Ar() {
  return (Ar = e(() => {
    z();
  }))();
}
var jr, Mr;
function Nr() {
  return (Nr = e(() => {
    (_(),
      r(),
      (jr = () => {
        if (t !== void 0) {
          let e = t.userAgent.toLowerCase();
          return (
            (e.indexOf(`safari`) > -1 ||
              e.indexOf(`framermobile`) > -1 ||
              e.indexOf(`framerx`) > -1) &&
            e.indexOf(`chrome`) < 0
          );
        }
        return !1;
      }),
      (Mr = () => s(() => jr(), [])));
  }))();
}
function Pr() {
  return (Pr = e(() => {
    (r(), Or());
  }))();
}
function Fr() {
  return (Fr = e(() => {
    (r(), z(), Or(), Er());
  }))();
}
function Ir() {
  return (Ir = e(() => {
    (z(), r(), xr());
  }))();
}
function Lr() {
  return s(() => ae.current(), []);
}
function Rr() {
  return s(() => ae.current() === ae.canvas, []);
}
function zr() {
  return (zr = e(() => {
    (r(), z());
  }))();
}
function Br() {
  return (Br = e(() => {
    r();
  }))();
}
function Vr(e) {
  let {
    borderRadius: t,
    isMixedBorderRadius: n,
    topLeftRadius: r,
    topRightRadius: i,
    bottomRightRadius: a,
    bottomLeftRadius: o,
  } = e;
  return s(() => (n ? `${r}px ${i}px ${a}px ${o}px` : `${t}px`), [t, n, r, i, a, o]);
}
var Hr;
function Ur() {
  return (Ur = e(() => {
    (r(),
      z(),
      (Hr = {
        borderRadius: {
          title: `Radius`,
          type: H.FusedNumber,
          toggleKey: `isMixedBorderRadius`,
          toggleTitles: [`Radius`, `Radius per corner`],
          valueKeys: [`topLeftRadius`, `topRightRadius`, `bottomRightRadius`, `bottomLeftRadius`],
          valueLabels: [`TL`, `TR`, `BR`, `BL`],
          min: 0,
        },
      }),
      H.FusedNumber);
  }))();
}
function Wr() {
  return (Wr = e(() => {
    (xr(), Tr(), Er(), Dr(), Or(), kr(), Ar(), Nr(), Pr(), Fr(), Ir(), zr(), Br(), Ur());
  }))();
}
function Gr(e) {
  let {
    width: t,
    height: n,
    topLeft: r,
    topRight: i,
    bottomRight: a,
    bottomLeft: o,
    id: s,
    children: c,
    ...l
  } = e;
  return l;
}
function Kr(e) {
  let t = Gr(e);
  return /*#__PURE__*/ f(ei, { ...t });
}
function qr(e) {
  let t = te(),
    n = g(!1),
    r = g(!1),
    i = u((t) => {
      if (!e.current) return;
      let n = (t === 1 ? 0.999 : t) * e.current.duration,
        r = Math.abs(e.current.currentTime - n) < 0.1;
      e.current.duration > 0 && !r && (e.current.currentTime = n);
    }, []);
  return {
    play: u(() => {
      let i = e.current;
      i &&
        ((i.preload = `auto`),
        !(
          i.currentTime > 0 &&
          i.onplaying &&
          !i.paused &&
          !i.ended &&
          i.readyState >= i.HAVE_CURRENT_DATA
        ) &&
          i &&
          !n.current &&
          t &&
          ((n.current = !0),
          (r.current = !0),
          i
            .play()
            .catch((e) => {})
            .finally(() => (n.current = !1))));
    }, []),
    pause: u(() => {
      e.current && !n.current && (e.current.pause(), (r.current = !1));
    }, []),
    setProgress: i,
    isPlaying: r,
  };
}
function Jr({ playingProp: e, muted: t, loop: n, playsinline: r, controls: i }) {
  let [a] = h(e),
    [o, s] = h(!1);
  e !== a && !o && s(!0);
  let c = a && t && n && r && !i && !o,
    l;
  return ((l = c ? `on-viewport` : a ? `on-mount` : `no-autoplay`), l);
}
function Yr(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function Xr(e) {
  return (e.match(/[A-Z]{2,}|[A-Z][a-z]+|[a-z]+|[A-Z]|\d+/gu) || []).map(Yr).join(` `);
}
var Zr, Qr, $r, ei, ti;
function ni() {
  return (ni = e(() => {
    (m(),
      z(),
      T(),
      Wr(),
      r(),
      (function (e) {
        ((e.Fill = `fill`),
          (e.Contain = `contain`),
          (e.Cover = `cover`),
          (e.None = `none`),
          (e.ScaleDown = `scale-down`));
      })((Zr ||= {})),
      (function (e) {
        ((e.Video = `Upload`), (e.Url = `URL`));
      })((Qr ||= {})),
      ($r = `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`),
      (ei = /*#__PURE__*/ n(function (e) {
        let {
            srcType: t = `URL`,
            srcUrl: n,
            srcFile: r = ``,
            posterEnabled: i = !1,
            controls: a = !1,
            playing: o = !0,
            loop: l = !0,
            muted: u = !0,
            playsinline: d = !0,
            restartOnEnter: p = !1,
            objectFit: m = `cover`,
            backgroundColor: h = `rgba(0,0,0,0)`,
            radius: _ = 0,
            volume: v = 25,
            startTime: b = 0,
            poster: x,
            playing: C,
            progress: w,
            onSeeked: T,
            onPause: E,
            onPlay: D,
            onEnd: O,
            onClick: k,
            onMouseEnter: A,
            onMouseLeave: j,
            onMouseDown: M,
            onMouseUp: N,
          } = e,
          P = g(),
          F = Mr(),
          I = g(null),
          L = g(null),
          R = Rr(),
          z = Lr(),
          B = R || z === ae.export,
          V = Vr(e),
          H = B
            ? `no-autoplay`
            : Jr({ playingProp: C, muted: u, loop: l, playsinline: d, controls: a }),
          ee = B ? !0 : y(P),
          U = !B && y(P, { margin: `10%`, once: !0 }),
          te = b === 100 ? 99.9 : b,
          { play: ne, pause: re, setProgress: ie, isPlaying: W } = qr(P);
        (c(() => {
          B || (H !== `on-viewport` && (C ? ne() : re()));
        }, [H, C]),
          c(() => {
            B || (ee && C && H !== `no-autoplay` && ne(), H === `on-viewport` && re());
          }, [H, ee, C]),
          c(() => {
            !R || x || i || te || !P.current || (P.current.currentTime = 0.01);
          }, [i, x, te]));
        let G = g(!1);
        (c(() => {
          if (!G.current) {
            G.current = !0;
            return;
          }
          let e = S(w) ? w.get() : (w ?? 0) * 0.01;
          ie((e ?? 0) || (te ?? 0) / 100);
        }, [te, r, n, w]),
          c(() => {
            if (S(w)) return w.on(`change`, (e) => ie(e));
          }, [w]),
          Sr(() => {
            I.current !== null && P.current && ((!L && l) || !I.current) && ne();
          }),
          Cr(() => {
            P.current && ((L.current = P.current.ended), (I.current = P.current.paused), re());
          }));
        let oe = s(() => {
          if (t === `URL`) return n + ``;
          if (t === `Upload`) return r + ``;
        }, [t, r, n, te]);
        return (
          c(() => {
            F && P.current && H === `on-mount` && setTimeout(() => ne(), 50);
          }, []),
          c(() => {
            P.current && !u && (P.current.volume = (v ?? 0) / 100);
          }, [v]),
          /*#__PURE__*/ f(`video`, {
            onClick: k,
            onMouseEnter: A,
            onMouseLeave: j,
            onMouseDown: M,
            onMouseUp: N,
            src: oe,
            loop: l,
            ref: P,
            onSeeked: (e) => T?.(e),
            onPause: (e) => E?.(e),
            onPlay: (e) => D?.(e),
            onEnded: (e) => O?.(e),
            autoPlay: W.current || H === `on-mount` || (C && H === `on-viewport` && ee),
            preload: W.current
              ? `auto`
              : B && !x
                ? `metadata`
                : H !== `on-mount` && !U
                  ? `none`
                  : `metadata`,
            poster:
              i && !r && n === $r
                ? `https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg`
                : i && x
                  ? x
                  : void 0,
            onLoadedData: () => {
              let e = P.current;
              e &&
                (e.currentTime < 0.3 && te > 0 && ie((te ?? 0) * 0.01),
                (W.current || H === `on-mount` || (C && H === `on-viewport` && ee)) && ne());
            },
            controls: a,
            muted: B ? !0 : u,
            playsInline: d,
            style: {
              cursor: k ? `pointer` : `auto`,
              width: `100%`,
              height: `100%`,
              borderRadius: V,
              display: `block`,
              objectFit: m,
              backgroundColor: h,
              objectPosition: `50% 50%`,
            },
          })
        );
      })),
      (Kr.displayName = `Video`),
      (ti = [`cover`, `fill`, `contain`, `scale-down`, `none`]),
      A(Kr, {
        srcType: {
          type: H.Enum,
          displaySegmentedControl: !0,
          title: `Source`,
          options: [`URL`, `Upload`],
        },
        srcUrl: {
          type: H.String,
          title: `URL`,
          defaultValue: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
          hidden(e) {
            return e.srcType === `Upload`;
          },
        },
        srcFile: {
          type: H.File,
          title: `File`,
          allowedFileTypes: [`mp4`, `webm`],
          description: `Only MP4 and WebM`,
          hidden(e) {
            return e.srcType === `URL`;
          },
        },
        playing: { type: H.Boolean, title: `Playing`, enabledTitle: `Yes`, disabledTitle: `No` },
        ...Hr,
        posterEnabled: {
          type: H.Boolean,
          title: `Poster`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
        },
        poster: {
          type: H.Image,
          title: `Image`,
          hidden: ({ posterEnabled: e }) => !e,
          description: `We recommend adding a poster. [Learn more](https://www.framer.com/help/articles/how-are-videos-optimized-in-framer/).`,
        },
        backgroundColor: { type: H.Color, title: `Background`, defaultValue: `rgba(0,0,0,0)` },
        startTime: { title: `Start Time`, type: H.Number, min: 0, max: 100, step: 0.1, unit: `%` },
        loop: { type: H.Boolean, title: `Loop`, enabledTitle: `Yes`, disabledTitle: `No` },
        objectFit: { type: H.Enum, title: `Fit`, options: ti, optionTitles: ti.map(Xr) },
        controls: {
          type: H.Boolean,
          title: `Controls`,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: !1,
        },
        muted: { type: H.Boolean, title: `Muted`, enabledTitle: `Yes`, disabledTitle: `No` },
        volume: {
          type: H.Number,
          max: 100,
          min: 0,
          unit: `%`,
          hidden: ({ muted: e }) => e,
          defaultValue: 25,
        },
        onEnd: { type: H.EventHandler },
        onSeeked: { type: H.EventHandler },
        onPause: { type: H.EventHandler },
        onPlay: { type: H.EventHandler },
        ...br,
      }));
  }))();
}
function ri(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ii, ai, oi, si, ci, li, ui, di, fi, pi, mi, hi, gi;
function _i() {
  return (_i = e(() => {
    (m(),
      z(),
      T(),
      r(),
      ni(),
      (ii = j(Kr)),
      (ai = ge(Kr)),
      (oi = [`xVwUJ5o7w`, `vUQAa1jEG`]),
      (si = `framer-RSeSy`),
      (ci = { vUQAa1jEG: `framer-v-1osidj5`, xVwUJ5o7w: `framer-v-pdq5yy` }),
      (li = { bounce: 0, delay: 0, duration: 0.6, type: `spring` }),
      (ui = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (di = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (fi = { "Image ": `xVwUJ5o7w`, Video: `vUQAa1jEG` }),
      (pi = b.create(a)),
      (mi = ({ file: e, height: t, id: n, image: r, width: i, ...a }) => ({
        ...a,
        B1_4iG1nE: r ??
          a.B1_4iG1nE ?? {
            pixelHeight: 1337,
            pixelWidth: 1080,
            src: `https://framerusercontent.com/images/DFMYuERcJoJGVvcvbEs1kwyBdYM.png?width=1080&height=1337`,
            srcSet: `https://framerusercontent.com/images/DFMYuERcJoJGVvcvbEs1kwyBdYM.png?scale-down-to=1024&width=1080&height=1337 827w,https://framerusercontent.com/images/DFMYuERcJoJGVvcvbEs1kwyBdYM.png?width=1080&height=1337 1080w`,
          },
        iIr66hNrH: e ?? a.iIr66hNrH,
        variant: fi[a.variant] ?? a.variant ?? `xVwUJ5o7w`,
      })),
      (hi = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (gi = O(
        /* @__PURE__ */ p(function (e, t) {
          let n = g(null),
            r = t ?? n,
            a = i(),
            { activeLocale: o, setLocale: s } = W(),
            c = q(),
            {
              style: l,
              className: u,
              layoutId: p,
              variant: m,
              B1_4iG1nE: h,
              iIr66hNrH: _,
              ...v
            } = mi(e),
            {
              baseVariant: y,
              classNames: x,
              clearLoadingGesture: S,
              gestureHandlers: C,
              gestureVariant: T,
              isLoading: E,
              setGestureState: D,
              setVariant: O,
              variants: k,
            } = I({
              cycleOrder: oi,
              defaultVariant: `xVwUJ5o7w`,
              ref: r,
              variant: m,
              variantClassNames: ci,
            }),
            A = hi(e, k),
            j = N(si),
            M = () => y === `vUQAa1jEG`,
            F = () => y !== `vUQAa1jEG`;
          return /*#__PURE__*/ f(w, {
            id: p ?? a,
            children: /*#__PURE__*/ f(pi, {
              animate: k,
              initial: !1,
              children: /*#__PURE__*/ f(di, {
                value: li,
                children: /*#__PURE__*/ d(b.div, {
                  ...v,
                  ...C,
                  className: N(j, `framer-pdq5yy`, u, x),
                  "data-framer-name": `Image `,
                  draggable: `false`,
                  layoutDependency: A,
                  layoutId: `xVwUJ5o7w`,
                  ref: r,
                  style: {
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                    ...l,
                  },
                  ...ri({ vUQAa1jEG: { "data-framer-name": `Video` } }, y, T),
                  children: [
                    M() &&
                      /*#__PURE__*/ f(K, {
                        children: /*#__PURE__*/ f(J, {
                          className: `framer-58atnu-container`,
                          isAuthoredByUser: !0,
                          isModuleExternal: !0,
                          layoutDependency: A,
                          layoutId: `Y7F7BP_kX-container`,
                          nodeId: `Y7F7BP_kX`,
                          rendersWithMotion: !0,
                          scopeId: `OzPOKBmWD`,
                          children: /*#__PURE__*/ f(Kr, {
                            backgroundColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                            borderRadius: 0,
                            bottomLeftRadius: 0,
                            bottomRightRadius: 0,
                            controls: !1,
                            height: `100%`,
                            id: `Y7F7BP_kX`,
                            isMixedBorderRadius: !1,
                            layoutId: `Y7F7BP_kX`,
                            loop: !0,
                            muted: !0,
                            objectFit: `cover`,
                            playing: !0,
                            posterEnabled: !0,
                            srcFile: _,
                            srcType: `Upload`,
                            srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                            startTime: 0,
                            style: { height: `100%`, width: `100%` },
                            topLeftRadius: 0,
                            topRightRadius: 0,
                            volume: 25,
                            width: `100%`,
                          }),
                        }),
                      }),
                    F() &&
                      /*#__PURE__*/ f(U, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          loading: P(
                            (c?.y || 0) +
                              (0 + ((c?.height || 191) - 0 - ((c?.height || 191) - 0) * 1) / 2)
                          ),
                          sizes: `max(${c?.width || `100vw`}, 1px)`,
                          ...ui(h),
                        },
                        className: `framer-1brd6fz`,
                        draggable: `false`,
                        layoutDependency: A,
                        layoutId: `MnGebX8lR`,
                      }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-RSeSy.framer-2o3t5k, .framer-RSeSy .framer-2o3t5k { display: block; }`,
          `.framer-RSeSy.framer-pdq5yy { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 191px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 171px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-RSeSy .framer-58atnu-container { flex: 1 0 0px; height: 100%; position: relative; width: 1px; }`,
          `.framer-RSeSy .framer-1brd6fz { flex: 1 0 0px; height: 100%; overflow: visible; position: relative; width: 1px; }`,
        ],
        `framer-RSeSy`
      )),
      (gi.displayName = `Video Card`),
      (gi.defaultProps = { height: 191, width: 171 }),
      A(gi, {
        variant: {
          options: [`xVwUJ5o7w`, `vUQAa1jEG`],
          optionTitles: [`Image `, `Video`],
          title: `Variant`,
          type: H.Enum,
        },
        B1_4iG1nE: {
          __defaultAssetReference: `data:framer/asset-reference,DFMYuERcJoJGVvcvbEs1kwyBdYM.png?originalFilename=01.png&preferredSize=auto`,
          title: `Image`,
          type: H.ResponsiveImage,
        },
        iIr66hNrH: ai?.srcFile && {
          ...ai.srcFile,
          __defaultAssetReference: ``,
          description: void 0,
          hidden: void 0,
          title: `File`,
        },
        oniIr66hNrHChange: { changes: `iIr66hNrH`, type: H.ChangeHandler },
      }),
      L(gi, [{ explicitInter: !0, fonts: [] }, ...ii], { supportsExplicitInterCodegen: !0 }));
  }))();
}
var vi, yi, bi, xi, Si, Ci, wi, Ti, Ei, Di, Oi, ki, Ai, ji, Mi;
function Ni() {
  return (Ni = e(() => {
    (m(),
      z(),
      T(),
      r(),
      we(),
      be(),
      et(),
      (vi = j(He)),
      (yi = R(b.div)),
      (bi = ge(He)),
      (xi = `framer-XS05R`),
      (Si = { pprnU5vTP: `framer-v-v48e2v` }),
      (Ci = {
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
      (wi = { damping: 20, delay: 0, mass: 2, stiffness: 120, type: `spring` }),
      (Ti = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ei = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (Di = b.create(a)),
      (Oi = ({ description: e, height: t, iconName: n, id: r, title: i, width: a, ...o }) => ({
        ...o,
        ADRUDeMTm:
          e ??
          o.ADRUDeMTm ??
          `Each project reflects a unique story. From bold visuals to thoughtful design, my selected works showcase years of creative growth and vision.`,
        BQtazzjaH:
          i ??
          o.BQtazzjaH ??
          `Client
Retention`,
        PyjuAHMRH: n ?? o.PyjuAHMRH ?? `Flower`,
      })),
      (ki = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ai = /*#__PURE__*/ p(function (e, t) {
        let n = g(null),
          r = t ?? n,
          o = i(),
          { activeLocale: s, setLocale: c } = W();
        q();
        let {
            style: l,
            className: u,
            layoutId: p,
            variant: m,
            BQtazzjaH: h,
            ADRUDeMTm: _,
            PyjuAHMRH: v,
            ...y
          } = Oi(e),
          {
            baseVariant: x,
            classNames: S,
            clearLoadingGesture: C,
            gestureHandlers: T,
            gestureVariant: E,
            isLoading: O,
            setGestureState: k,
            setVariant: A,
            variants: j,
          } = I({ defaultVariant: `pprnU5vTP`, ref: r, variant: m, variantClassNames: Si }),
          M = ki(e, j),
          P = N(xi, ve, $e);
        return /*#__PURE__*/ f(w, {
          id: p ?? o,
          children: /*#__PURE__*/ f(Di, {
            animate: j,
            initial: !1,
            children: /*#__PURE__*/ f(Ei, {
              value: Ti,
              children: /*#__PURE__*/ d(yi, {
                ...y,
                ...T,
                __framer__animate: { transition: wi },
                __framer__animateOnce: !0,
                __framer__enter: Ci,
                __framer__styleAppearEffectEnabled: !0,
                __framer__threshold: 0.5,
                __perspectiveFX: !1,
                __smartComponentFX: !0,
                __targetOpacity: 1,
                className: N(P, `framer-v48e2v`, u, S),
                "data-framer-name": `Why Choose`,
                layoutDependency: M,
                layoutId: `pprnU5vTP`,
                ref: r,
                style: { ...l },
                children: [
                  /*#__PURE__*/ d(b.div, {
                    className: `framer-1it8sxb`,
                    "data-framer-name": `Title`,
                    layoutDependency: M,
                    layoutId: `sCgDgu72T`,
                    children: [
                      /*#__PURE__*/ f(K, {
                        children: /*#__PURE__*/ f(J, {
                          className: `framer-ohpuzs-container`,
                          "data-framer-name": `ICON`,
                          isAuthoredByUser: !0,
                          layoutDependency: M,
                          layoutId: `e_hsExfWn-container`,
                          name: `ICON`,
                          nodeId: `e_hsExfWn`,
                          rendersWithMotion: !0,
                          scopeId: `SiMPcK80H`,
                          children: /*#__PURE__*/ f(He, {
                            color: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0))`,
                            height: `100%`,
                            iconSearch: `House`,
                            iconSelection: v,
                            id: `e_hsExfWn`,
                            layoutId: `e_hsExfWn`,
                            mirrored: !1,
                            name: `ICON`,
                            selectByList: !0,
                            style: { height: `100%`, width: `100%` },
                            weight: `thin`,
                            width: `100%`,
                          }),
                        }),
                      }),
                      /*#__PURE__*/ f(D, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ f(a, {
                          children: /*#__PURE__*/ d(b.p, {
                            className: `framer-styles-preset-16zkny`,
                            "data-styles-preset": `dn4SBv53G`,
                            style: {
                              "--framer-text-alignment": `left`,
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23)))`,
                            },
                            children: [`Client`, /*#__PURE__*/ f(b.br, {}), `Retention`],
                          }),
                        }),
                        className: `framer-wflojt`,
                        fonts: [`Inter`],
                        layoutDependency: M,
                        layoutId: `nSRlcsRxc`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                          "--framer-paragraph-spacing": `0px`,
                        },
                        text: h,
                        verticalAlignment: `center`,
                        withExternalLayout: !0,
                      }),
                    ],
                  }),
                  /*#__PURE__*/ f(D, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ f(a, {
                      children: /*#__PURE__*/ f(b.p, {
                        className: `framer-styles-preset-o3fw3z`,
                        "data-styles-preset": `xxYpVC2ns`,
                        style: {
                          "--framer-text-alignment": `left`,
                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0)))`,
                        },
                        children: `Each project reflects a unique story. From bold visuals to thoughtful design, my selected works showcase years of creative growth and vision.`,
                      }),
                    }),
                    className: `framer-1j4arwp`,
                    "data-framer-name": `Description`,
                    fonts: [`Inter`],
                    layoutDependency: M,
                    layoutId: `KKjPZDcZ2`,
                    style: {
                      "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0))`,
                      "--framer-paragraph-spacing": `0px`,
                    },
                    text: _,
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (ji = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-XS05R.framer-1pqf25z, .framer-XS05R .framer-1pqf25z { display: block; }`,
        `.framer-XS05R.framer-v48e2v { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 250px; }`,
        `.framer-XS05R .framer-1it8sxb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-XS05R .framer-ohpuzs-container { flex: none; height: 54px; position: relative; width: 54px; }`,
        `.framer-XS05R .framer-wflojt { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-XS05R .framer-1j4arwp { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        ...xe,
        ...rt,
      ]),
      (Mi = O(Ai, ji, `framer-XS05R`)),
      (Mi.displayName = `Cards/WhyChoose`),
      (Mi.defaultProps = { height: 230, width: 250 }),
      A(Mi, {
        BQtazzjaH: {
          defaultValue: `Client
Retention`,
          displayTextArea: !0,
          title: `Title`,
          type: H.String,
        },
        ADRUDeMTm: {
          defaultValue: `Each project reflects a unique story. From bold visuals to thoughtful design, my selected works showcase years of creative growth and vision.`,
          displayTextArea: !0,
          title: `Description`,
          type: H.String,
        },
        PyjuAHMRH: bi?.iconSelection && {
          ...bi.iconSelection,
          defaultValue: `Flower`,
          description: void 0,
          hidden: void 0,
          title: `icon Name`,
        },
      }),
      L(
        Mi,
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
          ...vi,
          ...M(Re),
          ...M(at),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var Pi, Fi, Ii, Li, Ri, zi, Bi, Vi, Hi, Ui, Wi, Gi;
function Ki() {
  return (Ki = e(() => {
    (m(),
      z(),
      T(),
      r(),
      Oe(),
      (Pi = j(ke)),
      (Fi = k(R(J))),
      (Ii = `framer-CeHAh`),
      (Li = { jCohpTlA4: `framer-v-1kv8bj0` }),
      (Ri = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (zi = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 100, delay: 0.3, mass: 3, stiffness: 500, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Bi = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 48,
      }),
      (Vi = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (Hi = b.create(a)),
      (Ui = ({ height: e, id: t, width: n, ...r }) => ({ ...r })),
      (Wi = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Gi = O(
        /* @__PURE__ */ p(function (e, t) {
          let n = g(null),
            r = t ?? n,
            a = i(),
            { activeLocale: o, setLocale: s } = W();
          q();
          let { style: c, className: l, layoutId: u, variant: p, ...m } = Ui(e),
            {
              baseVariant: h,
              classNames: _,
              clearLoadingGesture: v,
              gestureHandlers: y,
              gestureVariant: x,
              isLoading: S,
              setGestureState: C,
              setVariant: T,
              variants: E,
            } = I({ defaultVariant: `jCohpTlA4`, ref: r, variant: p, variantClassNames: Li }),
            D = Wi(e, E),
            O = N(Ii);
          return /*#__PURE__*/ f(w, {
            id: u ?? a,
            children: /*#__PURE__*/ f(Hi, {
              animate: E,
              initial: !1,
              children: /*#__PURE__*/ f(Vi, {
                value: Ri,
                children: /*#__PURE__*/ f(b.section, {
                  ...m,
                  ...y,
                  className: N(O, `framer-1kv8bj0`, l, _),
                  "data-framer-name": `Brands`,
                  layoutDependency: D,
                  layoutId: `jCohpTlA4`,
                  ref: r,
                  style: {
                    backgroundColor: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                    ...c,
                  },
                  children: /*#__PURE__*/ f(K, {
                    children: /*#__PURE__*/ f(Fi, {
                      __perspectiveFX: !1,
                      __smartComponentFX: !0,
                      __targetOpacity: 1,
                      animate: zi,
                      className: `framer-1pxampu-container`,
                      "data-framer-appear-id": `1pxampu`,
                      "data-framer-name": `Brands`,
                      initial: Bi,
                      isAuthoredByUser: !0,
                      isModuleExternal: !0,
                      layoutDependency: D,
                      layoutId: `ZKPozBtTW-container`,
                      name: `Brands`,
                      nodeId: `ZKPozBtTW`,
                      optimized: !0,
                      rendersWithMotion: !0,
                      scopeId: `Yxwohc4Ps`,
                      children: /*#__PURE__*/ f(ke, {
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
                        id: `ZKPozBtTW`,
                        layoutId: `ZKPozBtTW`,
                        name: `Brands`,
                        padding: 10,
                        paddingBottom: 10,
                        paddingLeft: 10,
                        paddingPerSide: !1,
                        paddingRight: 10,
                        paddingTop: 10,
                        sizingOptions: { heightType: !0, widthType: !0 },
                        slots: [
                          /*#__PURE__*/ d(b.div, {
                            className: `framer-3f0bgu`,
                            "data-framer-name": `Logos`,
                            layoutDependency: D,
                            layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                            children: [
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/NNqxclHeP68nlDuIamCrOVhEU.png`,
                                },
                                className: `framer-10wr269`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/ftbT1yo603WqnhjpGj71tTfBhM.png`,
                                },
                                className: `framer-rssm3t`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/SpLrQ65QasF4N7etGkmNcvxEuk.png`,
                                },
                                className: `framer-7q1bla`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/xtfT9KYo3pWtqV8vn3gp54qbxYc.png`,
                                },
                                className: `framer-1tmhcs8`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/NNqxclHeP68nlDuIamCrOVhEU.png`,
                                },
                                className: `framer-1egfug7`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/ShW68x7UBlhVTQpfbU3jG83J4.png`,
                                },
                                className: `framer-44skf8`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/ftbT1yo603WqnhjpGj71tTfBhM.png`,
                                },
                                className: `framer-598n8k`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/SpLrQ65QasF4N7etGkmNcvxEuk.png`,
                                },
                                className: `framer-14t82zu`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/xtfT9KYo3pWtqV8vn3gp54qbxYc.png`,
                                },
                                className: `framer-bt6uor`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                              /*#__PURE__*/ f(U, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 96,
                                  pixelWidth: 300,
                                  src: `../../assets/images/ShW68x7UBlhVTQpfbU3jG83J4.png`,
                                },
                                className: `framer-1rz4gwz`,
                                layoutDependency: D,
                                layoutId: `aQ5O3jn1r-CPO6_bCAv-0`,
                              }),
                            ],
                          }),
                        ],
                        speed: 40,
                        style: { height: `100%`, width: `100%` },
                        width: `100%`,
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
          `.framer-CeHAh.framer-9ktyyf, .framer-CeHAh .framer-9ktyyf { display: block; }`,
          `.framer-CeHAh.framer-1kv8bj0 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1200px; }`,
          `.framer-CeHAh .framer-1pxampu-container { flex: none; height: 48px; position: relative; width: 100%; }`,
          `.framer-CeHAh .framer-3f0bgu { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 48px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-CeHAh .framer-10wr269, .framer-CeHAh .framer-rssm3t, .framer-CeHAh .framer-7q1bla, .framer-CeHAh .framer-1tmhcs8, .framer-CeHAh .framer-1egfug7, .framer-CeHAh .framer-44skf8, .framer-CeHAh .framer-598n8k, .framer-CeHAh .framer-14t82zu, .framer-CeHAh .framer-bt6uor, .framer-CeHAh .framer-1rz4gwz { flex: none; height: 48px; position: relative; width: 150px; }`,
        ],
        `framer-CeHAh`
      )),
      (Gi.displayName = `Brands`),
      (Gi.defaultProps = { height: 48, width: 1200 }),
      L(Gi, [{ explicitInter: !0, fonts: [] }, ...Pi], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function qi(e) {
  let { mode: t, start: n, end: r, value: i, decimals: a, commas: o, color: s, animation: u } = e,
    f = ae.current() === ae.canvas,
    p = e.tag,
    m = b[e.tag],
    _ = t == "default",
    x = _ ? n : i,
    S = _ ? u.transition : e.transition,
    w = (e) => {
      let t = e.toFixed(a);
      return (o && (t = t.replace(/\B(?=(\d{3})+(?!\d))/g, `,`)), t);
    },
    [T, E] = h(x),
    [D, O] = h(T),
    [k, A] = h(null),
    j = g(null),
    M = y(j, { once: !e.animation.replay, amount: `some` });
  v(i);
  let N = (e, t) => {
    f ||
      (k && k.stop(),
      O(t),
      A(
        C(e, t, {
          ...S,
          onUpdate: (e) => {
            E(e);
          },
        })
      ));
  };
  return (
    c(() => {
      _ && u.trigger == `appear` && N(n, r);
    }, []),
    c(() => {
      _ && u.trigger == `layerInView` && (M ? N(n, r) : (k && k.stop(), E(n)));
    }, [M]),
    c(() => {
      _ || N(T, i);
    }, [i]),
    /*#__PURE__*/ d(l, {
      children: [
        /*#__PURE__*/ d(p, {
          style: {
            ...e.style,
            margin: 0,
            opacity: 0,
            pointerEvents: `none`,
            userSelect: `none`,
            textWrap: e.balance ? `balance` : void 0,
            fontVariantNumeric: e.monospace ? `tabular-nums` : void 0,
            textAlign: `center`,
            ...e.font,
          },
          children: [e.prefix, w(f ? x : D), e.suffix],
        }),
        /*#__PURE__*/ d(m, {
          ref: j,
          style: {
            position: `absolute`,
            inset: 0,
            userSelect: e.userSelect ? `auto` : `none`,
            fontVariantNumeric: e.monospace ? `tabular-nums` : void 0,
            margin: 0,
            ...(s.mode == `solid`
              ? { color: s.color }
              : {
                  WebkitBackgroundClip: `text`,
                  WebkitTextFillColor: `transparent`,
                  backgroundImage: `linear-gradient(${s.angle}deg, ${s.startColor}, ${s.endColor})`,
                }),
            textDecoration: e.decoration,
            textWrap: e.balance ? `balance` : void 0,
            textAlign: `center`,
            ...e.font,
            ...e.style,
          },
          children: [e.prefix, w(f ? x : T), e.suffix],
        }),
      ],
    })
  );
}
function Ji() {
  return (Ji = e(() => {
    (m(),
      z(),
      r(),
      T(),
      (qi.displayName = `Animated Number Counter`),
      A(qi, {
        mode: {
          type: H.Enum,
          options: [`default`, `variants`],
          optionTitles: [`Default`, `Variants`],
          displaySegmentedControl: !0,
        },
        value: { type: H.Number, defaultValue: 0, hidden: (e) => e.mode !== `variants` },
        start: { type: H.Number, defaultValue: 0, hidden: (e) => e.mode !== "default" },
        end: { type: H.Number, defaultValue: 100, hidden: (e) => e.mode !== "default" },
        animation: {
          type: H.Object,
          icon: `effect`,
          hidden: (e) => e.mode !== "default",
          controls: {
            trigger: {
              type: H.Enum,
              defaultValue: `layerInView`,
              options: [`appear`, `layerInView`],
              optionTitles: [`Appear`, `Layer in View`],
              displaySegmentedControl: !0,
              segmentedControlDirection: `vertical`,
            },
            replay: {
              type: H.Boolean,
              defaultValue: !0,
              hidden(e) {
                return e.trigger !== `layerInView`;
              },
            },
            transition: {
              type: H.Transition,
              defaultValue: { type: `spring`, duration: 1, bounce: 0 },
            },
          },
        },
        transition: {
          type: H.Transition,
          defaultValue: { type: `spring`, duration: 1, bounce: 0 },
          hidden: (e) => e.mode !== `variants`,
        },
        decimals: {
          type: H.Enum,
          defaultValue: 0,
          options: [0, 1, 2, 3],
          optionTitles: [`Off`, `1`, `2`, `3`],
          displaySegmentedControl: !0,
        },
        commas: { type: H.Boolean, defaultValue: !0 },
        font: {
          type: `font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 16, lineHeight: 1 },
        },
        color: {
          type: H.Object,
          controls: {
            mode: {
              type: H.Enum,
              defaultValue: `solid`,
              options: [`solid`, `gradient`],
              optionTitles: [`Solid`, `Gradient`],
              displaySegmentedControl: !0,
            },
            color: { type: H.Color, defaultValue: `#000`, hidden: (e) => e.mode !== `solid` },
            startColor: {
              type: H.Color,
              defaultValue: `#000`,
              hidden: (e) => e.mode !== `gradient`,
            },
            endColor: { type: H.Color, defaultValue: `#FFF`, hidden: (e) => e.mode !== `gradient` },
            angle: {
              type: H.Number,
              defaultValue: 180,
              min: -360,
              max: 360,
              unit: `°`,
              hidden: (e) => e.mode !== `gradient`,
            },
          },
        },
        prefix: { type: H.String, placeholder: `Prefix` },
        suffix: { type: H.String, placeholder: `Suffix` },
        decoration: {
          type: H.Enum,
          defaultValue: `none`,
          options: [`none`, `underline`, `line-through`],
          optionTitles: [`None`, `Underline`, `Strikethrough`],
        },
        balance: { type: H.Boolean, defaultValue: !1 },
        userSelect: { type: H.Boolean, defaultValue: !0 },
        tag: {
          type: H.Enum,
          defaultValue: `p`,
          displaySegmentedControl: !0,
          options: [`h1`, `h2`, `h3`, `p`],
          optionTitles: [`H1`, `H2`, `H3`, `P`],
        },
        monospace: {
          type: H.Boolean,
          defaultValue: !1,
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }));
  }))();
}
var Yi, Xi, Zi, Qi, $i, ea, ta, na, ra, ia, aa;
function oa() {
  return (oa = e(() => {
    (m(),
      z(),
      T(),
      r(),
      Ji(),
      et(),
      (Yi = j(qi)),
      (Xi = `framer-cBRYj`),
      (Zi = { sfGpBfn9U: `framer-v-1vqze7y` }),
      (Qi = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      ($i = ({ value: e, children: t }) => {
        let n = o(x),
          r = e ?? n.transition,
          i = s(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ f(x.Provider, { value: i, children: t });
      }),
      (ea = b.create(a)),
      (ta = ({
        end: e,
        height: t,
        id: n,
        prefix: r,
        start: i,
        suffix: a,
        title: o,
        width: s,
        ...c
      }) => ({
        ...c,
        BxSFJAa6O: r ?? c.BxSFJAa6O,
        dTdeIinrd:
          o ??
          c.dTdeIinrd ??
          `Client 
revenue`,
        J7_aT4sHa: i ?? c.J7_aT4sHa,
        JQGowXigM: e ?? c.JQGowXigM ?? 192,
        YsjZ8_Z3T: a ?? c.YsjZ8_Z3T,
      })),
      (na = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (ra = /*#__PURE__*/ p(function (e, t) {
        let n = g(null),
          r = t ?? n,
          o = i(),
          { activeLocale: s, setLocale: c } = W();
        q();
        let {
            style: l,
            className: u,
            layoutId: p,
            variant: m,
            dTdeIinrd: h,
            J7_aT4sHa: _,
            JQGowXigM: v,
            YsjZ8_Z3T: y,
            BxSFJAa6O: x,
            ...S
          } = ta(e),
          {
            baseVariant: C,
            classNames: T,
            clearLoadingGesture: E,
            gestureHandlers: O,
            gestureVariant: k,
            isLoading: A,
            setGestureState: j,
            setVariant: M,
            variants: P,
          } = I({ defaultVariant: `sfGpBfn9U`, ref: r, variant: m, variantClassNames: Zi }),
          F = na(e, P),
          L = N(Xi, $e);
        return /*#__PURE__*/ f(w, {
          id: p ?? o,
          children: /*#__PURE__*/ f(ea, {
            animate: P,
            initial: !1,
            children: /*#__PURE__*/ f($i, {
              value: Qi,
              children: /*#__PURE__*/ d(b.div, {
                ...S,
                ...O,
                className: N(L, `framer-1vqze7y`, u, T),
                "data-framer-name": `Default`,
                layoutDependency: F,
                layoutId: `sfGpBfn9U`,
                ref: r,
                style: { ...l },
                children: [
                  /*#__PURE__*/ f(K, {
                    children: /*#__PURE__*/ f(J, {
                      className: `framer-1yuw2aw-container`,
                      isAuthoredByUser: !0,
                      isModuleExternal: !0,
                      layoutDependency: F,
                      layoutId: `aDXGoV8U_-container`,
                      nodeId: `aDXGoV8U_`,
                      rendersWithMotion: !0,
                      scopeId: `Z5NqPajCK`,
                      children: /*#__PURE__*/ f(qi, {
                        animation: {
                          replay: !1,
                          transition: { bounce: 0, delay: 0, duration: 3, type: `spring` },
                          trigger: `layerInView`,
                        },
                        balance: !1,
                        color: {
                          angle: 180,
                          color: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                          endColor: `rgb(255, 255, 255)`,
                          mode: `solid`,
                          startColor: `rgb(0, 0, 0)`,
                        },
                        commas: !0,
                        decimals: 0,
                        decoration: `none`,
                        end: v,
                        font: {
                          fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                          fontFeatureSettings: `'zero' on, 'tnum' on, 'cv06' on, 'cv13' on, 'cv07' on, 'cv05' on, 'cv10' on, 'cv12' on, 'cv08' on, 'cv11' on, 'cv04' on, 'cv03' on, 'cv02' on, 'cv09' on`,
                          fontSize: `50px`,
                          fontStyle: `normal`,
                          fontWeight: 600,
                          letterSpacing: `-5.2px`,
                          lineHeight: `100%`,
                        },
                        height: `100%`,
                        id: `aDXGoV8U_`,
                        layoutId: `aDXGoV8U_`,
                        mode: `default`,
                        monospace: !1,
                        prefix: x,
                        start: _,
                        suffix: y,
                        tag: `h3`,
                        transition: { bounce: 0, delay: 0, duration: 1, type: `spring` },
                        userSelect: !0,
                        value: 190,
                        width: `100%`,
                      }),
                    }),
                  }),
                  /*#__PURE__*/ f(D, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ f(a, {
                      children: /*#__PURE__*/ f(b.p, {
                        className: `framer-styles-preset-o3fw3z`,
                        "data-styles-preset": `xxYpVC2ns`,
                        style: { "--framer-text-alignment": `left` },
                        children: /*#__PURE__*/ d(b.span, {
                          style: {
                            "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23)))`,
                          },
                          children: [`Client `, /*#__PURE__*/ f(b.br, {}), `revenue`],
                        }),
                      }),
                    }),
                    className: `framer-1yaq5lr`,
                    "data-framer-name": `Client Retention`,
                    fonts: [`Inter`],
                    layoutDependency: F,
                    layoutId: `QiOmAVojM`,
                    style: {
                      "--extracted-1w3ko1f": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                      "--framer-paragraph-spacing": `0px`,
                    },
                    text: h,
                    verticalAlignment: `center`,
                    withExternalLayout: !0,
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (ia = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-cBRYj.framer-1knnicb, .framer-cBRYj .framer-1knnicb { display: block; }`,
        `.framer-cBRYj.framer-1vqze7y { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-cBRYj .framer-1yuw2aw-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-cBRYj .framer-1yaq5lr { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...rt,
      ]),
      (aa = O(ra, ia, `framer-cBRYj`)),
      (aa.displayName = `Counter Number`),
      (aa.defaultProps = { height: 55, width: 111 }),
      A(aa, {
        dTdeIinrd: {
          defaultValue: `Client 
revenue`,
          displayTextArea: !0,
          title: `Title`,
          type: H.String,
        },
        J7_aT4sHa: { defaultValue: 0, title: `Start`, type: H.Number },
        JQGowXigM: { defaultValue: 192, title: `End`, type: H.Number },
        YsjZ8_Z3T: { defaultValue: ``, placeholder: `Suffix`, title: `Suffix`, type: H.String },
        BxSFJAa6O: { defaultValue: ``, placeholder: `Prefix`, title: `Prefix`, type: H.String },
      }),
      L(
        aa,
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
          ...Yi,
          ...M(at),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var sa,
  ca,
  la,
  ua,
  da,
  fa,
  pa,
  ma,
  ha,
  ga,
  _a,
  va,
  ya,
  ba,
  xa,
  Sa,
  Ca,
  wa,
  Ta,
  Ea,
  Da,
  Oa,
  ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  Ra,
  za,
  Ba,
  Va,
  $,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  eo,
  to,
  no,
  ro,
  io,
  ao,
  oo;
function so() {
  return (so = e(() => {
    (m(),
      z(),
      T(),
      r(),
      Ge(),
      Nt(),
      Jt(),
      Xe(),
      Rn(),
      Zn(),
      vr(),
      _i(),
      Ni(),
      st(),
      lt(),
      Ki(),
      oa(),
      dt(),
      be(),
      tt(),
      Fe(),
      Je(),
      Ne(),
      Me(),
      pt(),
      (sa = R(D)),
      (ca = k(D)),
      (la = k(b.div)),
      (ua = j(Mt)),
      (da = j(Xn)),
      (fa = j(qe)),
      (pa = j(aa)),
      (ma = j(Gi)),
      (ha = j(ct)),
      (ga = R(b.div)),
      (_a = j(ut)),
      (va = j(gi)),
      (ya = R(G)),
      (ba = j(Mi)),
      (xa = j(Ln)),
      (Sa = j(Q)),
      (Ca = j(Ke)),
      (wa = j(qt)),
      (Ta = {
        d7pxVM1J0: `(max-width: 809.98px)`,
        F0QHe0p_o: `(min-width: 810px) and (max-width: 1199.98px)`,
        WQLkyLRf1: `(min-width: 1200px)`,
      }),
      (Ea = () => typeof document < `u`),
      (Da = []),
      (Oa = `framer-ol7Si`),
      (ka = {
        d7pxVM1J0: `framer-v-18oo787`,
        F0QHe0p_o: `framer-v-v7u9ll`,
        WQLkyLRf1: `framer-v-72rtr7`,
      }),
      (Aa = (e, t, n) => (e && t ? `position` : n)),
      (ja = { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 30 }),
      (Ma = { damping: 60, delay: 0.1, mass: 1, stiffness: 300, type: `spring` }),
      (Na = {
        effect: ja,
        repeat: !1,
        startDelay: 2.5,
        threshold: 0.5,
        tokenization: `line`,
        transition: Ma,
        trigger: `onInView`,
        type: `appear`,
      }),
      (Pa = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: { damping: 40, delay: 2.5, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Fa = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        x: 0,
        y: 160,
      }),
      (Ia = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: { damping: 40, delay: 2.7, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (La = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: { damping: 40, delay: 2.9, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Ra = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: { damping: 40, delay: 3.1, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (za = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: { damping: 40, delay: 3.2, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Ba = {
        opacity: 0.7,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 100, delay: 2.7, mass: 3, stiffness: 500, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Va = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 48,
      }),
      ($ = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Ha = (e, t) => {
        if (e && typeof e == `object`) return { ...e, alt: t };
      }),
      (Ua = {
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
      (Wa = { damping: 20, delay: 0, mass: 2, stiffness: 120, type: `spring` }),
      (Ga = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Ka = () => ({
        from: { alias: `NCpuB447m`, data: ft, type: `Collection` },
        limit: { type: `LiteralValue`, value: 4 },
        select: [
          { collection: `NCpuB447m`, name: `XG3otaDlZ`, type: `Identifier` },
          { collection: `NCpuB447m`, name: `XpFWjsiiE`, type: `Identifier` },
          { collection: `NCpuB447m`, name: `XbJge9Fsp`, type: `Identifier` },
          { collection: `NCpuB447m`, name: `dAZk2Jaon`, type: `Identifier` },
          { collection: `NCpuB447m`, name: `y7hP7y7TX`, type: `Identifier` },
          { collection: `NCpuB447m`, name: `id`, type: `Identifier` },
        ],
      })),
      (qa = ({ query: e, pageSize: t, children: n }) => n(pe(e))),
      (Ja = {
        effect: ja,
        repeat: !1,
        startDelay: 0,
        threshold: 0.5,
        tokenization: `word`,
        transition: Ma,
        trigger: `onInView`,
        type: `appear`,
      }),
      (Ya = { Desktop: `WQLkyLRf1`, Phone: `d7pxVM1J0`, Tablet: `F0QHe0p_o` }),
      (Xa = ({ value: e }) =>
        re()
          ? null
          : /*#__PURE__*/ f(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Za = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Ya[r.variant] ?? r.variant ?? `WQLkyLRf1`,
      })),
      (Qa = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` }),
      ($a = { component: qt, transition: Qa, variant: `rxbQDmLhq` }),
      (eo = { component: qt, transition: Qa, variant: `RlDSxqyIz` }),
      (to = { component: qt, transition: Qa, variant: `DYtf1whK2` }),
      (no = { component: qt, transition: Qa, variant: `ZWmFD3B9X` }),
      (ro = /*#__PURE__*/ p(function (e, t) {
        let n = g(null),
          r = t ?? n;
        i();
        let { activeLocale: c, contentLocale: u, setLocale: p } = W(),
          m = q(),
          { style: h, className: _, layoutId: v, variant: y, ...S } = Za(e),
          C = s(() => mt({}, u), [u]);
        ie(C);
        let [T, E] = de(y, Ta, !1),
          O = N(Oa, ot, Ie, Ae, Qe, ve, je),
          k = o(oe)?.isLayoutTemplate,
          A = !!o(x)?.transition?.layout,
          j = Aa(k, A),
          M = he(`xRmFctSM4`),
          P = me(),
          I = he(`gT0D1WI1q`),
          L = he(`n65DgDe5n`),
          R = he(`StvEIReuI`);
        ee();
        let z = he(`b9nn1MVQM`),
          B = () => !Ea() || T !== `d7pxVM1J0`,
          V = he(`WiHQPsN4S`),
          H = he(`cjdbH6sP_`);
        return (
          se({ "1qb2mtm": no, "5z0s7q": to, "7e6ux9": eo, k781xm: $a }),
          /*#__PURE__*/ f(oe.Provider, {
            value: {
              activeVariantId: T,
              humanReadableVariantMap: Ya,
              primaryVariantId: `WQLkyLRf1`,
              variantClassNames: ka,
            },
            children: /*#__PURE__*/ d(w, {
              id: v ?? `augiA20Il`,
              children: [
                /*#__PURE__*/ f(Xa, {
                  value: `html body { background: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ d(b.div, {
                  ...S,
                  className: N(O, `framer-72rtr7`, _),
                  ref: r,
                  style: { ...h },
                  children: [
                    /*#__PURE__*/ d(b.section, {
                      className: `framer-esu0sc`,
                      "data-framer-name": `Introduction`,
                      id: M,
                      layout: j,
                      ref: P(M),
                      children: [
                        /*#__PURE__*/ d(`div`, {
                          className: `framer-9p6nbb`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1b841kq`,
                              "data-framer-name": `Text`,
                              children: [
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-wqmvhy`,
                                  "data-framer-name": `Line 1`,
                                  children: /*#__PURE__*/ f(sa, {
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
                                          y: 0,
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
                                          x: -800,
                                          y: 0,
                                        },
                                      },
                                    ],
                                    __framer__transformTrigger: `onScroll`,
                                    __fromCanvasComponent: !0,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    children: /*#__PURE__*/ f(a, {
                                      children: /*#__PURE__*/ f(`h1`, {
                                        className: `framer-styles-preset-1ad95qn`,
                                        "data-styles-preset": `oplXOJmwI`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                        },
                                        children: `LAVA`,
                                      }),
                                    }),
                                    className: `framer-1585hh7`,
                                    effect: Na,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-14lobts`,
                                  "data-framer-name": `Line2`,
                                  children: /*#__PURE__*/ f(sa, {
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
                                          y: 0,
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
                                          x: 800,
                                          y: 0,
                                        },
                                      },
                                    ],
                                    __framer__transformTrigger: `onScroll`,
                                    __fromCanvasComponent: !0,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    children: /*#__PURE__*/ f(a, {
                                      children: /*#__PURE__*/ f(`h2`, {
                                        className: `framer-styles-preset-18a6hfr`,
                                        "data-styles-preset": `ORsURQZGk`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `right`,
                                          "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                        },
                                        children: `Ind`,
                                      }),
                                    }),
                                    className: `framer-j3ig4i`,
                                    effect: Na,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-136hr2n`,
                              "data-framer-name": `Line 3`,
                              children: [
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-44xde5`,
                                  "data-framer-name": `CATEGORY`,
                                  children: [
                                    /*#__PURE__*/ f(b.div, {
                                      className: `framer-1l2wb2h`,
                                      "data-framer-name": `Branding`,
                                      style: { transformPerspective: 500 },
                                      children: /*#__PURE__*/ f(ca, {
                                        __fromCanvasComponent: !0,
                                        animate: Pa,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(`h3`, {
                                            className: `framer-styles-preset-d40eup`,
                                            "data-styles-preset": `zqWcEoHvc`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            },
                                            children: `BINCHOTAN`,
                                          }),
                                        }),
                                        className: `framer-1orzczn`,
                                        "data-framer-appear-id": `1orzczn`,
                                        fonts: [`Inter`],
                                        initial: Fa,
                                        optimized: !0,
                                        style: { transformPerspective: 1200 },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b.div, {
                                      className: `framer-n3kj3i`,
                                      "data-framer-name": `Design`,
                                      style: { transformPerspective: 500 },
                                      children: /*#__PURE__*/ f(ca, {
                                        __fromCanvasComponent: !0,
                                        animate: Ia,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(`h3`, {
                                            className: `framer-styles-preset-d40eup`,
                                            "data-styles-preset": `zqWcEoHvc`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            },
                                            children: `OGATAN`,
                                          }),
                                        }),
                                        className: `framer-1w7fi1t`,
                                        "data-framer-appear-id": `1w7fi1t`,
                                        fonts: [`Inter`],
                                        initial: Fa,
                                        optimized: !0,
                                        style: { transformPerspective: 1200 },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b.div, {
                                      className: `framer-fyy6gq`,
                                      "data-framer-name": `Development`,
                                      style: { transformPerspective: 500 },
                                      children: /*#__PURE__*/ f(ca, {
                                        __fromCanvasComponent: !0,
                                        animate: La,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(`h3`, {
                                            className: `framer-styles-preset-d40eup`,
                                            "data-styles-preset": `zqWcEoHvc`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            },
                                            children: `CHARCOAL BRIQUETTE`,
                                          }),
                                        }),
                                        className: `framer-12i5vpn`,
                                        "data-framer-appear-id": `12i5vpn`,
                                        fonts: [`Inter`],
                                        initial: Fa,
                                        optimized: !0,
                                        style: { transformPerspective: 1200 },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b.div, {
                                      className: `framer-1vy7d7k`,
                                      "data-framer-name": `Photography`,
                                      style: { transformPerspective: 500 },
                                      children: /*#__PURE__*/ f(ca, {
                                        __fromCanvasComponent: !0,
                                        animate: Ra,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(`h3`, {
                                            className: `framer-styles-preset-d40eup`,
                                            "data-styles-preset": `zqWcEoHvc`,
                                            style: {
                                              "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            },
                                            children: `PHOTOGRAPHY`,
                                          }),
                                        }),
                                        className: `framer-1w6mh46`,
                                        "data-framer-appear-id": `1w6mh46`,
                                        fonts: [`Inter`],
                                        initial: Fa,
                                        optimized: !0,
                                        style: { transformPerspective: 1200 },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b.div, {
                                      className: `framer-mqes28`,
                                      "data-framer-name": `Marketing`,
                                      style: { transformPerspective: 500 },
                                      children: /*#__PURE__*/ f(ca, {
                                        __fromCanvasComponent: !0,
                                        animate: za,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(`h3`, {
                                            className: `framer-styles-preset-d40eup`,
                                            "data-styles-preset": `zqWcEoHvc`,
                                            style: {
                                              "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            },
                                            children: `MARKETING`,
                                          }),
                                        }),
                                        className: `framer-1tfygq8`,
                                        "data-framer-appear-id": `1tfygq8`,
                                        fonts: [`Inter`],
                                        initial: Fa,
                                        optimized: !0,
                                        style: { transformPerspective: 1200 },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-tmjwg1`,
                                  "data-framer-name": `Right`,
                                  children: /*#__PURE__*/ f(Y, {
                                    breakpoint: T,
                                    overrides: {
                                      d7pxVM1J0: {
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(`p`, {
                                            className: `framer-styles-preset-16zkny`,
                                            "data-styles-preset": `dn4SBv53G`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            },
                                            children: `We build business solutions that drive real growth — efficient, scalable, and profit-focused.`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: /*#__PURE__*/ f(ca, {
                                      __fromCanvasComponent: !0,
                                      animate: Pa,
                                      children: /*#__PURE__*/ f(a, {
                                        children: /*#__PURE__*/ f(`h4`, {
                                          className: `framer-styles-preset-9verwv`,
                                          "data-styles-preset": `sh8wTnxQI`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          },
                                          children: `We build business solutions that drive real growth — efficient, scalable, and profit-focused.`,
                                        }),
                                      }),
                                      className: `framer-jggmdm`,
                                      "data-framer-appear-id": `jggmdm`,
                                      fonts: [`Inter`],
                                      initial: Fa,
                                      optimized: !0,
                                      style: { transformPerspective: 1200 },
                                      verticalAlignment: `center`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        /*#__PURE__*/ f(la, {
                          animate: Ba,
                          className: `framer-15saqbs`,
                          "data-framer-appear-id": `15saqbs`,
                          "data-framer-name": `Progressive Blur`,
                          initial: Va,
                          optimized: !0,
                        }),
                        /*#__PURE__*/ f(Y, {
                          breakpoint: T,
                          overrides: { d7pxVM1J0: { height: 1200, y: m?.y || 0 } },
                          children: /*#__PURE__*/ f(K, {
                            height: 1e3,
                            width: m?.width || `100vw`,
                            y: (m?.y || 0) + 0,
                            children: /*#__PURE__*/ f(G, {
                              className: `framer-dzqncm-container`,
                              "data-framer-name": `Hero`,
                              name: `Hero`,
                              nodeId: `YwlG__KpO`,
                              scopeId: `augiA20Il`,
                              children: /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: { d7pxVM1J0: { variant: $(`AoRFLNbhz`) } },
                                children: /*#__PURE__*/ f(Mt, {
                                  height: `100%`,
                                  id: `YwlG__KpO`,
                                  layoutId: `YwlG__KpO`,
                                  name: `Hero`,
                                  style: { height: `100%`, width: `100%` },
                                  variant: $(`FNNhMD9_a`),
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                        }),
                      ],
                    }),
                    /*#__PURE__*/ f(b.section, {
                      className: `framer-1hynnna`,
                      "data-framer-name": `Numbers`,
                      id: I,
                      layout: j,
                      ref: P(I),
                      children: /*#__PURE__*/ d(`div`, {
                        className: `framer-1ndrswz`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ f(`div`, {
                            className: `framer-i4gayb`,
                            "data-framer-name": `Image`,
                            children: /*#__PURE__*/ f(Y, {
                              breakpoint: T,
                              overrides: {
                                d7pxVM1J0: {
                                  width: `min(${m?.width || `100vw`} - 48px, 440px)`,
                                  y: (m?.y || 0) + 1280,
                                },
                                F0QHe0p_o: {
                                  height: 680,
                                  width: `min(max((min(${m?.width || `100vw`} - 64px, 1280px) - 24px) / 2, 1px), 300px)`,
                                  y: (m?.y || 0) + 1100,
                                },
                              },
                              children: /*#__PURE__*/ f(K, {
                                height: 600,
                                width: `max(min(max((min(${m?.width || `100vw`} - 128px, 1280px) - 48px) / 2, 1px), 440px), 1px)`,
                                y: (m?.y || 0) + 820,
                                children: /*#__PURE__*/ f(G, {
                                  className: `framer-7moltu-container`,
                                  nodeId: `YTsXv1VQs`,
                                  scopeId: `augiA20Il`,
                                  children: /*#__PURE__*/ f(Xn, {
                                    bNIxmSYTX: Ha(
                                      {
                                        pixelHeight: 512,
                                        pixelWidth: 512,
                                        src: `https://framerusercontent.com/images/UIbYRHeARgKQyncQDbBTfLEF0k.png?width=512&height=512`,
                                      },
                                      ``
                                    ),
                                    CXo7fyVBS: Ha(
                                      {
                                        pixelHeight: 1280,
                                        pixelWidth: 896,
                                        src: `../../assets/images/fd3PfavaULEOqoI2kVj4XmiR5g-4df816.png`,
                                        srcSet: `../../assets/images/fd3PfavaULEOqoI2kVj4XmiR5g.png 716w,../../assets/images/fd3PfavaULEOqoI2kVj4XmiR5g-4df816.png 896w`,
                                      },
                                      ``
                                    ),
                                    height: `100%`,
                                    Hu6fn5bt1: Ha(
                                      {
                                        pixelHeight: 1280,
                                        pixelWidth: 896,
                                        src: `https://framerusercontent.com/images/8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?width=896&height=1280`,
                                        srcSet: `https://framerusercontent.com/images/8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/8Hyh6pB3pbhNuDNsxVZH0w3kvKo.png?width=896&height=1280 896w`,
                                      },
                                      `Woman`
                                    ),
                                    id: `YTsXv1VQs`,
                                    layoutId: `YTsXv1VQs`,
                                    style: { height: `100%`, width: `100%` },
                                    UhE81XPkg: Ha(
                                      {
                                        pixelHeight: 1280,
                                        pixelWidth: 896,
                                        src: `https://framerusercontent.com/images/My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?width=896&height=1280`,
                                        srcSet: `https://framerusercontent.com/images/My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/My7SNbGqP7RXWC7NQ2gn0m4yxl8.png?width=896&height=1280 896w`,
                                      },
                                      `Sidewalk`
                                    ),
                                    variant: $(`fXz2uPEpF`),
                                    width: `100%`,
                                    YzLWPJL0x: Ha(
                                      {
                                        pixelHeight: 1280,
                                        pixelWidth: 896,
                                        src: `https://framerusercontent.com/images/uEuzLmHidyU1NDRflf2P1Y4ylsY.png?width=896&height=1280`,
                                        srcSet: `https://framerusercontent.com/images/uEuzLmHidyU1NDRflf2P1Y4ylsY.png?scale-down-to=1024&width=896&height=1280 716w,https://framerusercontent.com/images/uEuzLmHidyU1NDRflf2P1Y4ylsY.png?width=896&height=1280 896w`,
                                      },
                                      `Woman On The Sofa`
                                    ),
                                  }),
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-cxrj0w`,
                            "data-framer-name": `Content`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1648x0s`,
                                "data-framer-name": `Text`,
                                children: [
                                  /*#__PURE__*/ f(Y, {
                                    breakpoint: T,
                                    overrides: {
                                      d7pxVM1J0: { y: (m?.y || 0) + 1904 },
                                      F0QHe0p_o: { y: (m?.y || 0) + 1188.5 },
                                    },
                                    children: /*#__PURE__*/ f(K, {
                                      height: 22,
                                      y: (m?.y || 0) + 1144,
                                      children: /*#__PURE__*/ f(G, {
                                        className: `framer-1vkjofg-container`,
                                        nodeId: `uTyWalFiQ`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ f(qe, {
                                          bvYUJxwf_: `center`,
                                          dg_MYFFcN: `Our Commitment`,
                                          height: `100%`,
                                          id: `uTyWalFiQ`,
                                          layoutId: `uTyWalFiQ`,
                                          sfwFpE6pf: !0,
                                          uScxfp93T: `(01)`,
                                          variant: $(`ny16f_1Qt`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ f(D, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ f(a, {
                                      children: /*#__PURE__*/ d(`h2`, {
                                        className: `framer-styles-preset-m03qoc`,
                                        "data-styles-preset": `Ud050cgcT`,
                                        dir: `auto`,
                                        children: [
                                          /*#__PURE__*/ f(`span`, {
                                            style: {
                                              "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                            },
                                            children: `Consistent`,
                                          }),
                                          /*#__PURE__*/ f(`br`, {}),
                                          /*#__PURE__*/ f(`span`, {
                                            style: {
                                              "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                            },
                                            children: `quality in every`,
                                          }),
                                          /*#__PURE__*/ f(`br`, {}),
                                          /*#__PURE__*/ f(`span`, {
                                            style: {
                                              "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                            },
                                            children: `product, blending  innovative R&D`,
                                          }),
                                        ],
                                      }),
                                    }),
                                    className: `framer-1wp4q6k`,
                                    "data-framer-name": `Text`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ f(D, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ f(a, {
                                      children: /*#__PURE__*/ f(`p`, {
                                        className: `framer-styles-preset-16zkny`,
                                        "data-styles-preset": `dn4SBv53G`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                        },
                                        children: `Our commitment is to provide dependable charcoal energy through consistently high-quality briquettes. Ongoing research and development helps us improve the materials and production process, so each batch delivers reliable heat and performance you can count on.`,
                                      }),
                                    }),
                                    className: `framer-13zorn`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `center`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1rh1lde`,
                                "data-framer-name": `Counter`,
                                children: [
                                  /*#__PURE__*/ f(Y, {
                                    breakpoint: T,
                                    overrides: {
                                      d7pxVM1J0: {
                                        width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                        y: (m?.y || 0) + 2226,
                                      },
                                      F0QHe0p_o: {
                                        width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 24px) / 2, 1px)`,
                                        y: (m?.y || 0) + 1510.5,
                                      },
                                    },
                                    children: /*#__PURE__*/ f(K, {
                                      height: 55,
                                      width: `max(max((min(${m?.width || `100vw`} - 128px, 1280px) - 48px) / 2, 1px) / 3, 1px)`,
                                      y: (m?.y || 0) + 1434,
                                      children: /*#__PURE__*/ f(G, {
                                        className: `framer-hc3ric-container`,
                                        nodeId: `Q3_GIwJ80`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ f(aa, {
                                          BxSFJAa6O: ``,
                                          dTdeIinrd: `Client 
Revenue`,
                                          go4xqUQTh: /*#__PURE__*/ d(a, {
                                            children: [
                                              /*#__PURE__*/ f(`p`, { children: `Client\xA0` }),
                                              /*#__PURE__*/ f(`p`, { children: `revenue` }),
                                            ],
                                          }),
                                          height: `100%`,
                                          id: `Q3_GIwJ80`,
                                          J7_aT4sHa: 0,
                                          JQGowXigM: 190,
                                          layoutId: `Q3_GIwJ80`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                          YsjZ8_Z3T: ``,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ f(Y, {
                                    breakpoint: T,
                                    overrides: {
                                      d7pxVM1J0: {
                                        width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                        y: (m?.y || 0) + 2301,
                                      },
                                      F0QHe0p_o: {
                                        width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 24px) / 2, 1px)`,
                                        y: (m?.y || 0) + 1585.5,
                                      },
                                    },
                                    children: /*#__PURE__*/ f(K, {
                                      height: 55,
                                      width: `max(max((min(${m?.width || `100vw`} - 128px, 1280px) - 48px) / 2, 1px) / 3, 1px)`,
                                      y: (m?.y || 0) + 1434,
                                      children: /*#__PURE__*/ f(G, {
                                        className: `framer-15f4qey-container`,
                                        nodeId: `N46JyX_PR`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ f(aa, {
                                          BxSFJAa6O: ``,
                                          dTdeIinrd: `Client 
Retention`,
                                          go4xqUQTh: /*#__PURE__*/ d(a, {
                                            children: [
                                              /*#__PURE__*/ f(`p`, { children: `Client\xA0` }),
                                              /*#__PURE__*/ f(`p`, { children: `Retention` }),
                                            ],
                                          }),
                                          height: `100%`,
                                          id: `N46JyX_PR`,
                                          J7_aT4sHa: 0,
                                          JQGowXigM: 92,
                                          layoutId: `N46JyX_PR`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                          YsjZ8_Z3T: ``,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ f(Y, {
                                    breakpoint: T,
                                    overrides: {
                                      d7pxVM1J0: {
                                        width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                        y: (m?.y || 0) + 2376,
                                      },
                                      F0QHe0p_o: {
                                        width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 24px) / 2, 1px)`,
                                        y: (m?.y || 0) + 1660.5,
                                      },
                                    },
                                    children: /*#__PURE__*/ f(K, {
                                      height: 55,
                                      width: `max(max((min(${m?.width || `100vw`} - 128px, 1280px) - 48px) / 2, 1px) / 3, 1px)`,
                                      y: (m?.y || 0) + 1434,
                                      children: /*#__PURE__*/ f(G, {
                                        className: `framer-a906h2-container`,
                                        nodeId: `MemE14CsI`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ f(aa, {
                                          BxSFJAa6O: ``,
                                          dTdeIinrd: `individuals 
Rate`,
                                          go4xqUQTh: /*#__PURE__*/ d(a, {
                                            children: [
                                              /*#__PURE__*/ f(`p`, { children: `individuals\xA0` }),
                                              /*#__PURE__*/ f(`p`, { children: `Rate` }),
                                            ],
                                          }),
                                          height: `100%`,
                                          id: `MemE14CsI`,
                                          J7_aT4sHa: 0,
                                          JQGowXigM: 32,
                                          layoutId: `MemE14CsI`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                          YsjZ8_Z3T: `%`,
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
                    }),
                    /*#__PURE__*/ f(Y, {
                      breakpoint: T,
                      overrides: {
                        d7pxVM1J0: { y: (m?.y || 0) + 2511 },
                        F0QHe0p_o: { y: (m?.y || 0) + 1880 },
                      },
                      children: /*#__PURE__*/ f(K, {
                        height: 48,
                        width: m?.width || `100vw`,
                        y: (m?.y || 0) + 1240,
                        children: /*#__PURE__*/ f(G, {
                          className: `framer-vh60ur-container`,
                          id: L,
                          layout: j,
                          nodeId: `n65DgDe5n`,
                          ref: P(L),
                          scopeId: `augiA20Il`,
                          children: /*#__PURE__*/ f(Gi, {
                            height: `100%`,
                            id: `n65DgDe5n`,
                            layoutId: `n65DgDe5n`,
                            style: { width: `100%` },
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ f(b.section, {
                      className: `framer-1jclp51`,
                      "data-framer-name": `Works`,
                      id: R,
                      layout: j,
                      ref: P(R),
                      children: /*#__PURE__*/ d(`div`, {
                        className: `framer-1a8qshy`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ f(`div`, {
                            className: `framer-p324ip`,
                            "data-framer-name": `Text`,
                            children: /*#__PURE__*/ d(ga, {
                              __framer__animate: { transition: Wa },
                              __framer__animateOnce: !0,
                              __framer__enter: Ua,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0.5,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              className: `framer-1h76ph3`,
                              "data-framer-name": `Content`,
                              children: [
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-1ci5ko6`,
                                  "data-framer-name": `Left`,
                                  children: [
                                    /*#__PURE__*/ f(Y, {
                                      breakpoint: T,
                                      overrides: {
                                        d7pxVM1J0: {
                                          width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                          y: (m?.y || 0) + 2639,
                                        },
                                        F0QHe0p_o: {
                                          width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 30px) / 2, 1px)`,
                                          y: (m?.y || 0) + 2028,
                                        },
                                      },
                                      children: /*#__PURE__*/ f(K, {
                                        height: 22,
                                        width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 30px) / 2, 1px)`,
                                        y: (m?.y || 0) + 1408,
                                        children: /*#__PURE__*/ f(G, {
                                          className: `framer-vdf15t-container`,
                                          nodeId: `gtuu_4FaQ`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(qe, {
                                            bvYUJxwf_: `flex-start`,
                                            dg_MYFFcN: `PROJECTS`,
                                            height: `100%`,
                                            id: `gtuu_4FaQ`,
                                            layoutId: `gtuu_4FaQ`,
                                            sfwFpE6pf: !0,
                                            style: { width: `100%` },
                                            uScxfp93T: `(02)`,
                                            variant: $(`ny16f_1Qt`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ f(D, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ f(a, {
                                        children: /*#__PURE__*/ d(`h2`, {
                                          className: `framer-styles-preset-18a6hfr`,
                                          "data-styles-preset": `ORsURQZGk`,
                                          style: {
                                            "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                          },
                                          children: [`Latest `, /*#__PURE__*/ f(`br`, {}), `Works`],
                                        }),
                                      }),
                                      className: `framer-1o0iuid`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `center`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-th8pru`,
                                  "data-framer-name": `Right`,
                                  children: [
                                    /*#__PURE__*/ f(D, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ f(a, {
                                        children: /*#__PURE__*/ f(`p`, {
                                          className: `framer-styles-preset-16zkny`,
                                          "data-styles-preset": `dn4SBv53G`,
                                          style: {
                                            "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                          },
                                          children: `We craft digital products that speak for themselves — simple, fast, and user-focused. Here’s a look at how we turn challenges into seamless design solutions.`,
                                        }),
                                      }),
                                      className: `framer-1khmohk`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `center`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ f(F, {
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
                                        /*#__PURE__*/ f(Y, {
                                          breakpoint: T,
                                          overrides: {
                                            d7pxVM1J0: {
                                              width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                              y: (m?.y || 0) + 2980,
                                            },
                                            F0QHe0p_o: { y: (m?.y || 0) + 2188 },
                                          },
                                          children: /*#__PURE__*/ f(K, {
                                            height: 47,
                                            y: (m?.y || 0) + 1568,
                                            children: /*#__PURE__*/ f(G, {
                                              className: `framer-tj8a0-container`,
                                              nodeId: `EdpRFCRZb`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ f(Y, {
                                                breakpoint: T,
                                                overrides: {
                                                  d7pxVM1J0: {
                                                    clOaLmj7A: `10px 16px 10px 16px`,
                                                    pGUtmtZhY: e[2],
                                                    style: { width: `100%` },
                                                  },
                                                  F0QHe0p_o: { pGUtmtZhY: e[1] },
                                                },
                                                children: /*#__PURE__*/ f(ct, {
                                                  b6vIWEiPv: !0,
                                                  clOaLmj7A: `8px 16px 8px 16px`,
                                                  dAdCu1svV: `VIEW ALL WORKS`,
                                                  FaQdwK_QD: !1,
                                                  height: `100%`,
                                                  id: `EdpRFCRZb`,
                                                  layoutId: `EdpRFCRZb`,
                                                  NA35LJfmc: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                                  NBrtDUZKw: `ArrowRight`,
                                                  oELawCxrt: {
                                                    borderColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                    borderStyle: `solid`,
                                                    borderWidth: 2,
                                                  },
                                                  pGUtmtZhY: e[0],
                                                  q__jwmJGK: !0,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          /*#__PURE__*/ f(`div`, {
                            className: `framer-wndg31`,
                            "data-framer-name": `Line`,
                          }),
                          /*#__PURE__*/ f(`div`, {
                            className: `framer-aiq5zk`,
                            "data-framer-name": `Works`,
                            children: /*#__PURE__*/ f(`div`, {
                              className: `framer-24a00p`,
                              children: /*#__PURE__*/ f(le, {
                                children: /*#__PURE__*/ f(qa, {
                                  query: Ka(),
                                  children: (e, t, n) => {
                                    let r = e?.length ?? 0;
                                    return /*#__PURE__*/ f(l, {
                                      children: e?.map(
                                        (
                                          {
                                            dAZk2Jaon: e,
                                            id: t,
                                            XbJge9Fsp: n,
                                            XG3otaDlZ: i,
                                            XpFWjsiiE: a,
                                            y7hP7y7TX: o,
                                          },
                                          s
                                        ) => {
                                          ((i ??= ``), (n ??= ``), (e ??= ``), (o ??= ``));
                                          let c = s + 1;
                                          return /*#__PURE__*/ f(
                                            w,
                                            {
                                              id: `NCpuB447m-${t}`,
                                              children: /*#__PURE__*/ f(fe.Provider, {
                                                value: { XG3otaDlZ: i },
                                                children: /*#__PURE__*/ f(F, {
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
                                                  children: (t) =>
                                                    /*#__PURE__*/ f(Y, {
                                                      breakpoint: T,
                                                      overrides: {
                                                        d7pxVM1J0: {
                                                          width: `max(min(${m?.width || `100vw`} - 48px, 1280px), 1px)`,
                                                          y:
                                                            (m?.y || 0) +
                                                            3088 -
                                                            Math.max(r * 722 - 24, 0) / 2 +
                                                            (c - 1) * 722,
                                                        },
                                                        F0QHe0p_o: {
                                                          width: `max((max(min(${m?.width || `100vw`} - 64px, 1280px), 1px) - 24px) / 2, 50px)`,
                                                          y:
                                                            (m?.y || 0) +
                                                            2284 +
                                                            Math.floor((c - 1) / 2) * 722,
                                                        },
                                                      },
                                                      children: /*#__PURE__*/ f(K, {
                                                        height: 698,
                                                        width: `max((max(min(${m?.width || `100vw`} - 128px, 1280px), 1px) - 24px) / 2, 50px)`,
                                                        y:
                                                          (m?.y || 0) +
                                                          1680 +
                                                          Math.floor((c - 1) / 2) * 722,
                                                        children: /*#__PURE__*/ f(G, {
                                                          className: `framer-1gfkji1-container`,
                                                          nodeId: `Nk6_VFvnc`,
                                                          scopeId: `augiA20Il`,
                                                          children: /*#__PURE__*/ f(Y, {
                                                            breakpoint: T,
                                                            overrides: {
                                                              d7pxVM1J0: {
                                                                iPMQ40_CB: t[2],
                                                                variant: $(`BnPefoJqP`),
                                                              },
                                                              F0QHe0p_o: {
                                                                iPMQ40_CB: t[1],
                                                                variant: $(`BnPefoJqP`),
                                                              },
                                                            },
                                                            children: /*#__PURE__*/ f(ut, {
                                                              ebF1n0j2r: e,
                                                              height: `100%`,
                                                              id: `Nk6_VFvnc`,
                                                              iPMQ40_CB: t[0],
                                                              layoutId: `Nk6_VFvnc`,
                                                              maK60wNg4: o,
                                                              style: { width: `100%` },
                                                              V6sx94wG_: Ga(a),
                                                              variant: $(`Sk8cynhXK`),
                                                              width: `100%`,
                                                              yclpiKcXE: n,
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                }),
                                              }),
                                            },
                                            t
                                          );
                                        }
                                      ),
                                    });
                                  },
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ f(b.section, {
                      className: `framer-r44f8m`,
                      "data-framer-name": `Why Choose`,
                      id: z,
                      layout: j,
                      ref: P(z),
                      children: /*#__PURE__*/ d(`div`, {
                        className: `framer-clk980`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1raofxt`,
                            "data-framer-name": `Text`,
                            children: [
                              /*#__PURE__*/ d(ga, {
                                __framer__animate: { transition: Wa },
                                __framer__animateOnce: !0,
                                __framer__enter: Ua,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0.5,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                className: `framer-1phi4yy`,
                                "data-framer-name": `Text`,
                                children: [
                                  /*#__PURE__*/ f(Y, {
                                    breakpoint: T,
                                    overrides: {
                                      d7pxVM1J0: {
                                        width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                        y: (m?.y || 0) + 3248,
                                      },
                                      F0QHe0p_o: {
                                        width: `calc(max((min(${m?.width || `100vw`} - 64px, 1280px) - 20px) / 3, 50px) * 2 + 10px)`,
                                        y: (m?.y || 0) + 2484,
                                      },
                                    },
                                    children: /*#__PURE__*/ f(K, {
                                      height: 22,
                                      width: `calc(max((min(${m?.width || `100vw`} - 128px, 1280px) - 20px) / 3, 50px) * 2 + 10px)`,
                                      y: (m?.y || 0) + 1920,
                                      children: /*#__PURE__*/ f(G, {
                                        className: `framer-t7pami-container`,
                                        nodeId: `afoZ1Yx1b`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ f(qe, {
                                          bvYUJxwf_: `flex-start`,
                                          dg_MYFFcN: `Why Choose LAVA`,
                                          height: `100%`,
                                          id: `afoZ1Yx1b`,
                                          layoutId: `afoZ1Yx1b`,
                                          sfwFpE6pf: !0,
                                          style: { width: `100%` },
                                          uScxfp93T: `(03)`,
                                          variant: $(`ny16f_1Qt`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ f(D, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ f(a, {
                                      children: /*#__PURE__*/ f(`h2`, {
                                        className: `framer-styles-preset-18a6hfr`,
                                        "data-styles-preset": `ORsURQZGk`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                        },
                                        children: `Why LAVA?`,
                                      }),
                                    }),
                                    className: `framer-1ktqhql`,
                                    effect: Ja,
                                    fonts: [`Inter`],
                                    verticalAlignment: `center`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              B() &&
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-w7kedn hidden-18oo787`,
                                  "data-framer-name": `Right`,
                                  children: /*#__PURE__*/ f(Y, {
                                    breakpoint: T,
                                    overrides: {
                                      F0QHe0p_o: {
                                        width: `min(max((min(${m?.width || `100vw`} - 64px, 1280px) - 20px) / 3, 50px), 248px)`,
                                        y: (m?.y || 0) + 2484,
                                      },
                                    },
                                    children: /*#__PURE__*/ f(K, {
                                      height: 159,
                                      width: `min(max((min(${m?.width || `100vw`} - 128px, 1280px) - 20px) / 3, 50px), 248px)`,
                                      y: (m?.y || 0) + 1920,
                                      children: /*#__PURE__*/ f(ya, {
                                        __framer__animate: { transition: Wa },
                                        __framer__animateOnce: !0,
                                        __framer__enter: Ua,
                                        __framer__styleAppearEffectEnabled: !0,
                                        __framer__threshold: 0.5,
                                        __perspectiveFX: !1,
                                        __targetOpacity: 1,
                                        className: `framer-pq32l0-container`,
                                        nodeId: `k0KMVpD4P`,
                                        rendersWithMotion: !0,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ f(gi, {
                                          B1_4iG1nE: Ha(
                                            {
                                              pixelHeight: 1337,
                                              pixelWidth: 1080,
                                              src: `https://framerusercontent.com/images/DFMYuERcJoJGVvcvbEs1kwyBdYM.png?width=1080&height=1337`,
                                              srcSet: `https://framerusercontent.com/images/DFMYuERcJoJGVvcvbEs1kwyBdYM.png?scale-down-to=1024&width=1080&height=1337 827w,https://framerusercontent.com/images/DFMYuERcJoJGVvcvbEs1kwyBdYM.png?width=1080&height=1337 1080w`,
                                            },
                                            `Room`
                                          ),
                                          height: `100%`,
                                          id: `k0KMVpD4P`,
                                          iIr66hNrH: `../../assets/misc/rOQYaZXQCrRwFCBvFvQvQ2Zvm0.mp4`,
                                          layoutId: `k0KMVpD4P`,
                                          style: {
                                            height: `100%`,
                                            maxWidth: `100%`,
                                            width: `100%`,
                                          },
                                          variant: $(`vUQAa1jEG`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                            ],
                          }),
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-15sl3t9`,
                            "data-framer-name": `Cards`,
                            children: [
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 3447,
                                  },
                                  F0QHe0p_o: {
                                    width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 20px) / 2, 50px)`,
                                    y: (m?.y || 0) + 2699,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 230,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 72px) / 4, 1px)`,
                                  y: (m?.y || 0) + 2161,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-7hloha-container`,
                                    nodeId: `u5Q89cmM_`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Mi, {
                                      ADRUDeMTm: `We begin by shaping tailored strategies and performing in-depth research to reveal critical insights. This creates a solid roadmap for impactful, measurable outcomes.`,
                                      BQtazzjaH: `Strategy &
Research`,
                                      height: `100%`,
                                      id: `u5Q89cmM_`,
                                      layoutId: `u5Q89cmM_`,
                                      PyjuAHMRH: `Strategy`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 3709,
                                  },
                                  F0QHe0p_o: {
                                    width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 20px) / 2, 50px)`,
                                    y: (m?.y || 0) + 2699,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 230,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 72px) / 4, 1px)`,
                                  y: (m?.y || 0) + 2161,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-1vcau1q-container`,
                                    nodeId: `pGM6Z6LqE`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Mi, {
                                      ADRUDeMTm: `We transform ideas into engaging designs and functional prototypes that bring your vision to life. This approach ensures smooth collaboration and early validation.`,
                                      BQtazzjaH: `Design &\xA0 
Prototype`,
                                      height: `100%`,
                                      id: `pGM6Z6LqE`,
                                      layoutId: `pGM6Z6LqE`,
                                      PyjuAHMRH: `Sphere`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 3971,
                                  },
                                  F0QHe0p_o: {
                                    width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 20px) / 2, 50px)`,
                                    y: (m?.y || 0) + 2973,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 230,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 72px) / 4, 1px)`,
                                  y: (m?.y || 0) + 2161,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-11s68fv-container`,
                                    nodeId: `Wq3XTTMGI`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Mi, {
                                      ADRUDeMTm: `We craft reliable solutions, perform thorough testing, and fine-tune for top performance. The result is efficient, high-impact outcomes that drive long-term success.`,
                                      BQtazzjaH: `Build, Test &\xA0 
Optimize`,
                                      height: `100%`,
                                      id: `Wq3XTTMGI`,
                                      layoutId: `Wq3XTTMGI`,
                                      PyjuAHMRH: `Layout`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 4233,
                                  },
                                  F0QHe0p_o: {
                                    width: `max((min(${m?.width || `100vw`} - 64px, 1280px) - 20px) / 2, 50px)`,
                                    y: (m?.y || 0) + 2973,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 230,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 72px) / 4, 1px)`,
                                  y: (m?.y || 0) + 2161,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-1ws0lnx-container`,
                                    nodeId: `Xez2JoR4_`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Mi, {
                                      ADRUDeMTm: `We launch with precision and provide ongoing support to help your product grow. By thorough understanding of your goals and users, we ensure speedy and lasting results.`,
                                      BQtazzjaH: `Launch &\xA0
Support`,
                                      height: `100%`,
                                      id: `Xez2JoR4_`,
                                      layoutId: `Xez2JoR4_`,
                                      PyjuAHMRH: `RocketLaunch`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ f(b.section, {
                      className: `framer-1ya9opu`,
                      "data-framer-name": `Service`,
                      id: V,
                      layout: j,
                      ref: P(V),
                      children: /*#__PURE__*/ d(`div`, {
                        className: `framer-1o7b1ai`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(ga, {
                            __framer__animate: { transition: Wa },
                            __framer__animateOnce: !0,
                            __framer__enter: Ua,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.5,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-1xenn4s`,
                            "data-framer-name": `Title`,
                            children: [
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: { y: (m?.y || 0) + 4623 },
                                  F0QHe0p_o: { y: (m?.y || 0) + 3403 },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 22,
                                  y: (m?.y || 0) + 2631,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-1k7vu8m-container`,
                                    nodeId: `wvqCdX71D`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(qe, {
                                      bvYUJxwf_: `center`,
                                      dg_MYFFcN: `Our Services`,
                                      height: `100%`,
                                      id: `wvqCdX71D`,
                                      layoutId: `wvqCdX71D`,
                                      sfwFpE6pf: !0,
                                      uScxfp93T: `(04)`,
                                      variant: $(`dRf5fsK5Q`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(D, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ f(a, {
                                  children: /*#__PURE__*/ f(`h2`, {
                                    className: `framer-styles-preset-18a6hfr`,
                                    "data-styles-preset": `ORsURQZGk`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                    },
                                    children: `Services`,
                                  }),
                                }),
                                className: `framer-1aktw84`,
                                effect: Ja,
                                fonts: [`Inter`],
                                verticalAlignment: `center`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ f(Y, {
                            breakpoint: T,
                            overrides: {
                              d7pxVM1J0: {
                                width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                y: (m?.y || 0) + 4841,
                              },
                              F0QHe0p_o: {
                                width: `min(${m?.width || `100vw`} - 64px, 1280px)`,
                                y: (m?.y || 0) + 3619,
                              },
                            },
                            children: /*#__PURE__*/ f(K, {
                              height: 781,
                              width: `min(${m?.width || `100vw`} - 128px, 1280px)`,
                              y: (m?.y || 0) + 2847,
                              children: /*#__PURE__*/ f(G, {
                                className: `framer-1kgp4fj-container`,
                                nodeId: `G718r0SBh`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ f(Y, {
                                  breakpoint: T,
                                  overrides: {
                                    d7pxVM1J0: { variant: $(`ahKN7o5Se`) },
                                    F0QHe0p_o: { variant: $(`Yz8m7SK5X`) },
                                  },
                                  children: /*#__PURE__*/ f(Ln, {
                                    h2QFIa86Z: `1qb2mtm`,
                                    height: `100%`,
                                    id: `G718r0SBh`,
                                    layoutId: `G718r0SBh`,
                                    lVTXes8OT: `k781xm`,
                                    nM49zxtOZ: `7e6ux9`,
                                    style: { width: `100%` },
                                    variant: $(`mpbuSloB4`),
                                    width: `100%`,
                                    wNMx0LJLM: `5z0s7q`,
                                  }),
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ f(b.section, {
                      className: `framer-g9zdlk`,
                      "data-framer-name": `FAQ`,
                      id: H,
                      layout: j,
                      ref: P(H),
                      children: /*#__PURE__*/ d(`div`, {
                        className: `framer-9zn1q`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(ga, {
                            __framer__animate: { transition: Wa },
                            __framer__animateOnce: !0,
                            __framer__enter: Ua,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.5,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-2himii`,
                            "data-framer-name": `Content`,
                            children: [
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: { y: (m?.y || 0) + 5758 },
                                  F0QHe0p_o: { y: (m?.y || 0) + 4624 },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 22,
                                  y: (m?.y || 0) + 4236,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-1ss9qre-container`,
                                    nodeId: `QyEIt4nNk`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(qe, {
                                      bvYUJxwf_: `center`,
                                      dg_MYFFcN: `FAQ`,
                                      height: `100%`,
                                      id: `QyEIt4nNk`,
                                      layoutId: `QyEIt4nNk`,
                                      sfwFpE6pf: !0,
                                      uScxfp93T: `(05)`,
                                      variant: $(`ny16f_1Qt`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(D, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ f(a, {
                                  children: /*#__PURE__*/ d(`h2`, {
                                    className: `framer-styles-preset-18a6hfr`,
                                    "data-styles-preset": `ORsURQZGk`,
                                    children: [
                                      /*#__PURE__*/ f(`span`, {
                                        style: {
                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                        },
                                        children: `Frequently `,
                                      }),
                                      /*#__PURE__*/ f(`br`, {}),
                                      /*#__PURE__*/ f(`span`, {
                                        style: {
                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                        },
                                        children: `Asked`,
                                      }),
                                      /*#__PURE__*/ f(`br`, {}),
                                      /*#__PURE__*/ f(`span`, {
                                        style: {
                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                        },
                                        children: `Questions`,
                                      }),
                                    ],
                                  }),
                                }),
                                className: `framer-wf3kyj`,
                                "data-framer-name": `Text`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-31m7ka`,
                            "data-framer-name": `Content`,
                            children: [
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 5972,
                                  },
                                  F0QHe0p_o: {
                                    width: `min(${m?.width || `100vw`} - 64px, 1280px)`,
                                    y: (m?.y || 0) + 4870,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 174,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 32px) / 2, 1px)`,
                                  y: (m?.y || 0) + 3884,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-1rwl8pl-container`,
                                    nodeId: `GiO2SJoT2`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Y, {
                                      breakpoint: T,
                                      overrides: { d7pxVM1J0: { variant: $(`MP8V106Sh`) } },
                                      children: /*#__PURE__*/ f(Q, {
                                        CAMoD9Z8N: `What is your typical turnaround time?`,
                                        cBVn29Nvc: `02`,
                                        ejE4iIxQg: !0,
                                        height: `100%`,
                                        id: `GiO2SJoT2`,
                                        layoutId: `GiO2SJoT2`,
                                        nkgOxRUtD: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                        rz_T6n7XM: `Most projects take between 2–4 weeks, depending on scope and feedback cycles. LAVA keeps timelines realistic and communication transparent.`,
                                        style: { width: `100%` },
                                        variant: $(`f_jFP5Z0z`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 6154,
                                  },
                                  F0QHe0p_o: {
                                    width: `min(${m?.width || `100vw`} - 64px, 1280px)`,
                                    y: (m?.y || 0) + 5052,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 174,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 32px) / 2, 1px)`,
                                  y: (m?.y || 0) + 4058,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-g0147f-container`,
                                    nodeId: `ynlIGnzeB`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Y, {
                                      breakpoint: T,
                                      overrides: { d7pxVM1J0: { variant: $(`MP8V106Sh`) } },
                                      children: /*#__PURE__*/ f(Q, {
                                        CAMoD9Z8N: `Do you offer custom design solutions?`,
                                        cBVn29Nvc: `02`,
                                        ejE4iIxQg: !0,
                                        height: `100%`,
                                        id: `ynlIGnzeB`,
                                        layoutId: `ynlIGnzeB`,
                                        nkgOxRUtD: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                        rz_T6n7XM: `Absolutely. Every project at LAVA is tailored to your brand goals, audience, and style — no templates, only crafted experiences.`,
                                        style: { width: `100%` },
                                        variant: $(`f_jFP5Z0z`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 6336,
                                  },
                                  F0QHe0p_o: {
                                    width: `min(${m?.width || `100vw`} - 64px, 1280px)`,
                                    y: (m?.y || 0) + 5234,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 174,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 32px) / 2, 1px)`,
                                  y: (m?.y || 0) + 4232,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-ygb3mp-container`,
                                    nodeId: `XReDUZCDh`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Y, {
                                      breakpoint: T,
                                      overrides: { d7pxVM1J0: { variant: $(`MP8V106Sh`) } },
                                      children: /*#__PURE__*/ f(Q, {
                                        CAMoD9Z8N: `What industries do you specialize in?`,
                                        cBVn29Nvc: `02`,
                                        ejE4iIxQg: !0,
                                        height: `100%`,
                                        id: `XReDUZCDh`,
                                        layoutId: `XReDUZCDh`,
                                        nkgOxRUtD: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                        rz_T6n7XM: `LAVA works across creative, tech, lifestyle, and startup sectors — focusing on brands that value strategy, clarity, and design impact.`,
                                        style: { width: `100%` },
                                        variant: $(`f_jFP5Z0z`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 6518,
                                  },
                                  F0QHe0p_o: {
                                    width: `min(${m?.width || `100vw`} - 64px, 1280px)`,
                                    y: (m?.y || 0) + 5416,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 174,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 32px) / 2, 1px)`,
                                  y: (m?.y || 0) + 4406,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-efx34-container`,
                                    nodeId: `cWa9AENOK`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Y, {
                                      breakpoint: T,
                                      overrides: { d7pxVM1J0: { variant: $(`MP8V106Sh`) } },
                                      children: /*#__PURE__*/ f(Q, {
                                        CAMoD9Z8N: `Can you handle both design and development?`,
                                        cBVn29Nvc: `02`,
                                        ejE4iIxQg: !0,
                                        height: `100%`,
                                        id: `cWa9AENOK`,
                                        layoutId: `cWa9AENOK`,
                                        nkgOxRUtD: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                        rz_T6n7XM: `Yes. Our in-house team covers everything from concept and UI/UX to full web development, ensuring seamless execution and delivery.`,
                                        style: { width: `100%` },
                                        variant: $(`f_jFP5Z0z`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ f(Y, {
                                breakpoint: T,
                                overrides: {
                                  d7pxVM1J0: {
                                    width: `min(${m?.width || `100vw`} - 48px, 1280px)`,
                                    y: (m?.y || 0) + 6700,
                                  },
                                  F0QHe0p_o: {
                                    width: `min(${m?.width || `100vw`} - 64px, 1280px)`,
                                    y: (m?.y || 0) + 5598,
                                  },
                                },
                                children: /*#__PURE__*/ f(K, {
                                  height: 174,
                                  width: `max((min(${m?.width || `100vw`} - 128px, 1280px) - 32px) / 2, 1px)`,
                                  y: (m?.y || 0) + 4580,
                                  children: /*#__PURE__*/ f(G, {
                                    className: `framer-z8j1l3-container`,
                                    nodeId: `FkyMIcu63`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(Y, {
                                      breakpoint: T,
                                      overrides: { d7pxVM1J0: { variant: $(`MP8V106Sh`) } },
                                      children: /*#__PURE__*/ f(Q, {
                                        CAMoD9Z8N: `Do you provide post-launch support?`,
                                        cBVn29Nvc: `02`,
                                        ejE4iIxQg: !0,
                                        height: `100%`,
                                        id: `FkyMIcu63`,
                                        layoutId: `FkyMIcu63`,
                                        nkgOxRUtD: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                        rz_T6n7XM: `Definitely. LAVA offers ongoing maintenance, design updates, and performance monitoring to help your project grow long-term.`,
                                        style: { width: `100%` },
                                        variant: $(`f_jFP5Z0z`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ f(K, {
                      children: /*#__PURE__*/ f(G, {
                        className: `framer-1cnhj9u-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: j,
                        nodeId: `AvjZKK1tt`,
                        scopeId: `augiA20Il`,
                        children: /*#__PURE__*/ f(Ke, {
                          height: `100%`,
                          id: `AvjZKK1tt`,
                          intensity: 20,
                          layoutId: `AvjZKK1tt`,
                          width: `100%`,
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ f(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (io = [
        `.framer-ol7Si.framer-lux5qc, .framer-ol7Si .framer-lux5qc { display: block; }`,
        `.framer-ol7Si.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); cursor: default; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1200px; }`,
        `.framer-ol7Si .framer-esu0sc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100vh; justify-content: center; overflow: hidden; padding: 0px 64px 0px 64px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-9p6nbb { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; max-width: 1280px; overflow: visible; padding: 0px; position: relative; width: 1px; z-index: 2; }`,
        `.framer-ol7Si .framer-1b841kq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-wqmvhy { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; mix-blend-mode: difference; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1585hh7, .framer-ol7Si .framer-j3ig4i { --framer-paragraph-spacing: 0px; flex: 1 0 0px; height: auto; mix-blend-mode: difference; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ol7Si .framer-14lobts { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-136hr2n { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-end; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-44xde5 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-1l2wb2h, .framer-ol7Si .framer-n3kj3i, .framer-ol7Si .framer-fyy6gq, .framer-ol7Si .framer-1vy7d7k, .framer-ol7Si .framer-mqes28 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1orzczn, .framer-ol7Si .framer-1w7fi1t, .framer-ol7Si .framer-12i5vpn, .framer-ol7Si .framer-1w6mh46, .framer-ol7Si .framer-1tfygq8 { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre; width: auto; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-ol7Si .framer-tmjwg1, .framer-ol7Si .framer-th8pru { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-jggmdm { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-ol7Si .framer-15saqbs { -webkit-mask: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0,0,0,1) 100%) add; background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgb(255, 255, 255) 100%); bottom: 0px; flex: none; height: 200px; left: calc(50.00000000000002% - 100% / 2); mask: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%) add; opacity: 0.7; overflow: hidden; position: absolute; width: 100%; will-change: var(--framer-will-change-effect-override, transform); z-index: 2; }`,
        `.framer-ol7Si .framer-dzqncm-container { flex: none; height: 100%; left: calc(50.00000000000002% - 100% / 2); position: absolute; top: calc(50.00000000000002% - 100% / 2); width: 100%; z-index: 1; }`,
        `.framer-ol7Si .framer-1hynnna, .framer-ol7Si .framer-g9zdlk { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 120px 64px 120px 64px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-ol7Si .framer-1ndrswz { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; max-width: 1280px; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-i4gayb { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; max-width: 440px; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-7moltu-container { align-self: stretch; flex: 1 0 0px; height: auto; min-height: 600px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-cxrj0w { align-content: flex-start; align-items: flex-start; align-self: stretch; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: auto; justify-content: space-between; overflow: visible; padding: 24px 0px 0px 0px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-1648x0s { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1vkjofg-container, .framer-ol7Si .framer-tj8a0-container, .framer-ol7Si .framer-1k7vu8m-container, .framer-ol7Si .framer-1ss9qre-container, .framer-ol7Si .framer-1cnhj9u-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-ol7Si .framer-1wp4q6k, .framer-ol7Si .framer-13zorn, .framer-ol7Si .framer-1o0iuid, .framer-ol7Si .framer-1khmohk, .framer-ol7Si .framer-1ktqhql, .framer-ol7Si .framer-1aktw84, .framer-ol7Si .framer-wf3kyj { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ol7Si .framer-1rh1lde { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-hc3ric-container, .framer-ol7Si .framer-15f4qey-container, .framer-ol7Si .framer-a906h2-container, .framer-ol7Si .framer-7hloha-container, .framer-ol7Si .framer-1vcau1q-container, .framer-ol7Si .framer-11s68fv-container, .framer-ol7Si .framer-1ws0lnx-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-vh60ur-container { flex: none; height: auto; position: relative; width: 100%; z-index: 1; }`,
        `.framer-ol7Si .framer-1jclp51, .framer-ol7Si .framer-r44f8m { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 120px 64px 120px 64px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-ol7Si .framer-1a8qshy { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-end; max-width: 1280px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-p324ip { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1h76ph3 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 30px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1ci5ko6 { align-content: flex-start; align-items: flex-start; align-self: stretch; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 7px; height: auto; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-vdf15t-container, .framer-ol7Si .framer-t7pami-container, .framer-ol7Si .framer-1kgp4fj-container, .framer-ol7Si .framer-1rwl8pl-container, .framer-ol7Si .framer-g0147f-container, .framer-ol7Si .framer-ygb3mp-container, .framer-ol7Si .framer-efx34-container, .framer-ol7Si .framer-z8j1l3-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-wndg31 { background-color: var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, #e0e0e0); flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-aiq5zk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-24a00p { align-self: stretch; display: grid; flex: 1 0 0px; gap: 24px 24px; grid-auto-rows: min-content; grid-template-columns: repeat(2, minmax(50px, 1fr)); height: auto; justify-content: center; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-1gfkji1-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-clk980 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 82px; height: min-content; justify-content: flex-end; max-width: 1280px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1raofxt { display: grid; flex: none; gap: 0px 10px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1phi4yy { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 17px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-w7kedn { align-content: flex-end; align-items: flex-end; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: 100%; justify-content: flex-start; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-pq32l0-container { flex: 1 0 0px; height: 1px; max-width: 248px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-ol7Si .framer-15sl3t9 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-1ya9opu { align-content: center; align-items: center; background-color: var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, #151722); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 72px; height: min-content; justify-content: center; overflow: visible; padding: 120px 64px 120px 64px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-ol7Si .framer-1o7b1ai { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 44px; height: min-content; justify-content: center; max-width: 1280px; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-ol7Si .framer-1xenn4s { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 30px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-9zn1q { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; max-width: 1280px; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ol7Si .framer-2himii { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 24px 0px 24px 0px; position: relative; width: 1px; }`,
        `.framer-ol7Si .framer-31m7ka { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 16px 0px 16px 0px; position: relative; width: 1px; }`,
        ...nt,
        ...Be,
        ...Ve,
        ...Ye,
        ...xe,
        ...Le,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-ol7Si.framer-72rtr7 { width: 810px; } .framer-ol7Si .framer-esu0sc { padding: 0px 32px 0px 32px; } .framer-ol7Si .framer-1hynnna, .framer-ol7Si .framer-1jclp51, .framer-ol7Si .framer-r44f8m, .framer-ol7Si .framer-1ya9opu, .framer-ol7Si .framer-g9zdlk { padding: 100px 32px 100px 32px; } .framer-ol7Si .framer-1ndrswz, .framer-ol7Si .framer-1a8qshy { gap: 24px; } .framer-ol7Si .framer-i4gayb { flex-direction: column; max-width: 300px; order: 0; } .framer-ol7Si .framer-7moltu-container { align-self: unset; height: 1px; min-height: 680px; width: 100%; } .framer-ol7Si .framer-cxrj0w { align-content: center; align-items: center; gap: 32px; justify-content: center; order: 1; } .framer-ol7Si .framer-1rh1lde { flex-direction: column; gap: 20px; } .framer-ol7Si .framer-hc3ric-container, .framer-ol7Si .framer-15f4qey-container, .framer-ol7Si .framer-a906h2-container { flex: none; width: 100%; } .framer-ol7Si .framer-p324ip, .framer-ol7Si .framer-1raofxt { order: 0; } .framer-ol7Si .framer-wndg31 { order: 1; } .framer-ol7Si .framer-aiq5zk { order: 2; } .framer-ol7Si .framer-clk980 { gap: 56px; } .framer-ol7Si .framer-15sl3t9 { align-content: unset; align-items: unset; display: grid; gap: 44px 20px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); order: 1; } .framer-ol7Si .framer-7hloha-container, .framer-ol7Si .framer-1vcau1q-container, .framer-ol7Si .framer-11s68fv-container, .framer-ol7Si .framer-1ws0lnx-container { align-self: start; flex: none; justify-self: start; width: 100%; } .framer-ol7Si .framer-9zn1q { flex-direction: column; } .framer-ol7Si .framer-2himii { flex: none; gap: 32px; order: 0; width: 100%; } .framer-ol7Si .framer-31m7ka { flex: none; gap: 8px; justify-content: flex-start; order: 1; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-ol7Si.framer-72rtr7 { width: 390px; } .framer-ol7Si .framer-esu0sc { flex-direction: column; height: 120vh; order: 0; overflow: visible; padding: 120px 24px 120px 24px; } .framer-ol7Si .framer-9p6nbb { flex: none; gap: 40px; justify-content: flex-start; width: 100%; } .framer-ol7Si .framer-1b841kq { gap: 10px; } .framer-ol7Si .framer-136hr2n { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 50px; } .framer-ol7Si .framer-44xde5, .framer-ol7Si .framer-tmjwg1, .framer-ol7Si .framer-hc3ric-container, .framer-ol7Si .framer-15f4qey-container, .framer-ol7Si .framer-a906h2-container, .framer-ol7Si .framer-th8pru, .framer-ol7Si .framer-7hloha-container, .framer-ol7Si .framer-1vcau1q-container, .framer-ol7Si .framer-11s68fv-container, .framer-ol7Si .framer-1ws0lnx-container { flex: none; width: 100%; } .framer-ol7Si .framer-dzqncm-container { height: 120vh; top: 0px; } .framer-ol7Si .framer-1hynnna { order: 1; padding: 80px 24px 80px 24px; } .framer-ol7Si .framer-1ndrswz { flex-direction: column; gap: 24px; } .framer-ol7Si .framer-i4gayb { flex: none; flex-direction: column; width: 100%; } .framer-ol7Si .framer-7moltu-container { align-self: unset; height: 1px; width: 100%; } .framer-ol7Si .framer-cxrj0w { align-self: unset; flex: none; gap: 32px; height: min-content; justify-content: flex-start; padding: 0px; width: 100%; } .framer-ol7Si .framer-1rh1lde { flex-direction: column; gap: 20px; } .framer-ol7Si .framer-vh60ur-container { order: 2; } .framer-ol7Si .framer-1jclp51 { order: 3; padding: 80px 24px 80px 24px; } .framer-ol7Si .framer-1a8qshy { gap: 30px; } .framer-ol7Si .framer-1h76ph3, .framer-ol7Si .framer-15sl3t9 { flex-direction: column; gap: 32px; } .framer-ol7Si .framer-1ci5ko6 { align-self: unset; flex: none; height: min-content; width: 100%; } .framer-ol7Si .framer-tj8a0-container { width: 100%; } .framer-ol7Si .framer-24a00p { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; } .framer-ol7Si .framer-1gfkji1-container, .framer-ol7Si .framer-1phi4yy { align-self: unset; } .framer-ol7Si .framer-r44f8m { order: 4; padding: 80px 24px 80px 24px; } .framer-ol7Si .framer-clk980 { gap: 40px; } .framer-ol7Si .framer-1raofxt { align-content: flex-end; align-items: flex-end; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 32px 40px; justify-content: flex-start; } .framer-ol7Si .framer-1ya9opu { order: 5; padding: 80px 24px 80px 24px; } .framer-ol7Si .framer-1xenn4s { gap: 32px; } .framer-ol7Si .framer-g9zdlk { order: 6; padding: 56px 24px 56px 24px; } .framer-ol7Si .framer-9zn1q { flex-direction: column; gap: 40px; justify-content: flex-start; } .framer-ol7Si .framer-2himii { flex: none; gap: 32px; justify-content: flex-start; padding: 0px; width: 100%; } .framer-ol7Si .framer-31m7ka { flex: none; gap: 8px; justify-content: flex-start; padding: 0px; width: 100%; } .framer-ol7Si .framer-1cnhj9u-container { order: 7; }}`,
      ]),
      (ao = O(ro, io, `framer-ol7Si`)),
      (ao.displayName = `Home`),
      (ao.defaultProps = { height: 7335.6, width: 1200 }),
      L(
        ao,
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
          ...ua,
          ...da,
          ...fa,
          ...pa,
          ...ma,
          ...ha,
          ..._a,
          ...va,
          ...ba,
          ...xa,
          ...Sa,
          ...Ca,
          ...wa,
          ...M(it),
          ...M(Pe),
          ...M(Ue),
          ...M(Ze),
          ...M(Re),
          ...M(ze),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (ao.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = B.get(Ka(), n, r);
          return ne(
            [
              () => i.preload(),
              () => E(Mt, {}, t),
              () => E(Xn, {}, t),
              () => E(qe, {}, t),
              () => E(aa, {}, t),
              () => E(Gi, {}, t),
              () => E(ct, {}, t),
              () => E(gi, {}, t),
              () => E(Mi, {}, t),
              () => E(Ln, {}, t),
              () => E(Q, {}, t),
              async () => {
                let e = (await ue(() => i.readMaybeAsync(), t)) ?? [];
                return ne(
                  e.flatMap((e) => () => E(ut, {}, t)),
                  t
                );
              },
            ],
            t
          );
        },
      }),
      (oo = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FrameraugiA20Il`,
            slots: [],
            annotations: {
              framerComponentViewportWidth: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"F0QHe0p_o":{"layout":["fixed","auto"]},"d7pxVM1J0":{"layout":["fixed","auto"]}}}`,
              framerAcceptsLayoutTemplate: `true`,
              framerColorSyntax: `true`,
              framerDisplayContentsDiv: `false`,
              framerImmutableVariables: `true`,
              framerAutoSizeImages: `true`,
              framerResponsiveScreen: `true`,
              framerScrollSections: `{"xRmFctSM4":{"pattern":":xRmFctSM4","name":"introduction"},"gT0D1WI1q":{"pattern":":gT0D1WI1q","name":"numbers"},"n65DgDe5n":{"pattern":":n65DgDe5n","name":"brands"},"StvEIReuI":{"pattern":":StvEIReuI","name":"works"},"b9nn1MVQM":{"pattern":":b9nn1MVQM","name":"why-choose"},"WiHQPsN4S":{"pattern":":WiHQPsN4S","name":"service"},"cjdbH6sP_":{"pattern":":cjdbH6sP_","name":"faq"}}`,
              framerIntrinsicWidth: `1200`,
              framerContractVersion: `1`,
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicHeight: `7335.6`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
so();
export { oo as __FramerMetadata__, ao as default, Da as queryParamNames };
//# sourceMappingURL=HgmJ2S81rmMhYfpMkYaCGKYI9ZjievfcP2idvsbH9Kw.ifiv4RMi.mjs.map
