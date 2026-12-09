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
  Dt as y,
  E as b,
  I as x,
  L as S,
  O as C,
  R as w,
  St as T,
  T as E,
  Tt as D,
  W as O,
  a as k,
  c as ee,
  d as A,
  et as j,
  ft as M,
  gt as te,
  ht as ne,
  i as N,
  l as re,
  lt as ie,
  m as P,
  ot as F,
  r as I,
  s as L,
  st as ae,
  ut as R,
  y as z,
  yt as oe,
} from "./framer.VMGgtUFg.mjs";
import {
  B,
  F as V,
  G as H,
  I as se,
  J as ce,
  K as le,
  L as ue,
  M as de,
  N as fe,
  P as pe,
  R as me,
  j as U,
  q as he,
  z as ge,
} from "./toplevel-deps.3PgXd2QL.mjs";
import { n as _e, t as W } from "./shared-lib.BhHcYk7Q.mjs";
import { a as G, i as ve, n as ye, o as be, r as xe, t as Se } from "./sh8wTnxQI.D8bYkVWt.mjs";
import { n as Ce, t as K } from "./Phosphor.UVpmsV0R.mjs";
import { i as we, n as Te, r as Ee, t as De } from "./binryo3rg.Cj5-YURH.mjs";
import { n as Oe, r as ke } from "./qJ4Vqcweh.HwKtL3kx.mjs";
function q(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re, ze, Be, Ve, He, J;
function Ue() {
  return (Ue = e(() => {
    (u(),
      O(),
      h(),
      t(),
      B(),
      (Ae = [`E2jsMdGzO`, `zZWOwCF7H`, `zgRUuiSEO`, `e4Woc_Mu6`]),
      (je = `framer-6bIl2`),
      (Me = {
        E2jsMdGzO: `framer-v-ikkznq`,
        e4Woc_Mu6: `framer-v-jjrcjd`,
        zgRUuiSEO: `framer-v-16y6ipl`,
        zZWOwCF7H: `framer-v-11wwjik`,
      }),
      (Ne = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Pe = (e) => {
        if (typeof e != `number`) return e;
        if (Number.isFinite(e)) return Math.max(0, e) + `px`;
      }),
      (Fe = ({ value: e, children: t }) => {
        let n = i(p),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ c(p.Provider, { value: o, children: t });
      }),
      (Ie = f.create(r)),
      (Le = {
        "Phone Number": `tel`,
        "Text Area": `textarea`,
        Date: `date`,
        Email: `email`,
        Number: `number`,
        Text: `text`,
        Time: `time`,
        URL: `url`,
      }),
      (Re = { Blur: `e4Woc_Mu6`, Deafult: `E2jsMdGzO`, Focus: `zZWOwCF7H`, Invalid: `zgRUuiSEO` }),
      (ze = ({
        borderColor: e,
        height: t,
        id: n,
        lable: r,
        name1: i,
        padding: a,
        placeholder: o,
        required: s,
        tITleColor: c,
        type: l,
        width: u,
        ...d
      }) => ({
        ...d,
        aEFzUWBXu: a ?? d.aEFzUWBXu ?? `12px`,
        jM0I6beaL: e ??
          d.jM0I6beaL ?? {
            borderBottomWidth: 1,
            borderColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224)) /* {"name":"Content 40"} */`,
            borderLeftWidth: 0,
            borderRightWidth: 0,
            borderStyle: `solid`,
            borderTopWidth: 0,
          },
        nDFQefddw:
          c ?? d.nDFQefddw ?? `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
        rEKlpd7CH: Le[l] ?? l ?? d.rEKlpd7CH ?? `text`,
        rFmygPZkx: s ?? d.rFmygPZkx ?? !0,
        RKEzFGxLp: i ?? d.RKEzFGxLp ?? `Name`,
        v6foCoe2r: r ?? d.v6foCoe2r ?? `Name`,
        variant: Re[d.variant] ?? d.variant ?? `E2jsMdGzO`,
        Y9NMMTRYT: o ?? d.Y9NMMTRYT ?? `your name`,
      })),
      (Be = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ve = /*#__PURE__*/ l(function (e, t) {
        let i = d(null),
          a = t ?? i,
          o = n(),
          { activeLocale: l, setLocale: u } = ne();
        ae();
        let {
            style: p,
            className: h,
            layoutId: g,
            variant: v,
            v6foCoe2r: y,
            rEKlpd7CH: b,
            Y9NMMTRYT: x,
            RKEzFGxLp: S,
            rFmygPZkx: w,
            aEFzUWBXu: E,
            nDFQefddw: D,
            jM0I6beaL: O,
            ...k
          } = ze(e),
          {
            baseVariant: A,
            classNames: j,
            clearLoadingGesture: M,
            gestureHandlers: te,
            gestureVariant: N,
            isLoading: re,
            setGestureState: ie,
            setVariant: P,
            variants: I,
          } = T({
            cycleOrder: Ae,
            defaultVariant: `E2jsMdGzO`,
            ref: a,
            variant: v,
            variantClassNames: Me,
          }),
          L = Be(e, I),
          { activeVariantCallback: R, delay: z } = F(A),
          oe = R(async (...e) => {
            P(`zZWOwCF7H`);
          }),
          B = R(async (...e) => {
            P(`e4Woc_Mu6`);
          }),
          V = R(async (...e) => {
            P(`zgRUuiSEO`);
          }),
          H = C(je, ue);
        return /*#__PURE__*/ c(m, {
          id: g ?? o,
          children: /*#__PURE__*/ c(Ie, {
            animate: I,
            initial: !1,
            children: /*#__PURE__*/ c(Fe, {
              value: Ne,
              children: /*#__PURE__*/ s(f.label, {
                ...k,
                ...te,
                className: C(H, `framer-ikkznq`, h, j),
                "data-border": !0,
                "data-framer-name": `Deafult`,
                layoutDependency: L,
                layoutId: `E2jsMdGzO`,
                ref: a,
                style: {
                  "--border-bottom-width": `0px`,
                  "--border-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                  "--border-left-width": `0px`,
                  "--border-right-width": `0px`,
                  "--border-style": `solid`,
                  "--border-top-width": `0px`,
                  ...p,
                },
                ...q(
                  {
                    e4Woc_Mu6: { "data-framer-name": `Blur` },
                    zgRUuiSEO: { "data-framer-name": `Invalid` },
                    zZWOwCF7H: { "data-framer-name": `Focus` },
                  },
                  A,
                  N
                ),
                children: [
                  /*#__PURE__*/ c(_, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ c(r, {
                      children: /*#__PURE__*/ c(f.p, {
                        className: `framer-styles-preset-kz4is`,
                        "data-styles-preset": `YrK0iTyFl`,
                        style: {
                          "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-nDFQefddw-w5Hu3wFjZ))`,
                        },
                        children: `Name`,
                      }),
                    }),
                    className: `framer-mgy692`,
                    fonts: [`Inter`],
                    layoutDependency: L,
                    layoutId: `dfMaeCB2n`,
                    style: {
                      "--extracted-r6o4lv": `var(--variable-reference-nDFQefddw-w5Hu3wFjZ)`,
                      "--variable-reference-nDFQefddw-w5Hu3wFjZ": D,
                    },
                    text: y,
                    variants: {
                      zgRUuiSEO: {
                        "--extracted-r6o4lv": `var(--token-aacc1a20-8b57-48bb-8ac4-bdbac7db300a, rgb(255, 36, 36))`,
                      },
                    },
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                    ...q(
                      {
                        zgRUuiSEO: {
                          children: /*#__PURE__*/ c(r, {
                            children: /*#__PURE__*/ c(f.p, {
                              className: `framer-styles-preset-kz4is`,
                              "data-styles-preset": `YrK0iTyFl`,
                              style: {
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-aacc1a20-8b57-48bb-8ac4-bdbac7db300a, rgb(255, 36, 36)))`,
                              },
                              children: `Name`,
                            }),
                          }),
                        },
                      },
                      A,
                      N
                    ),
                  }),
                  /*#__PURE__*/ c(ee, {
                    className: `framer-1nsc28c`,
                    inputName: S,
                    layoutDependency: L,
                    layoutId: `of4vn7cnA`,
                    onBlur: B,
                    onFocus: oe,
                    onInvalid: V,
                    placeholder: x,
                    required: w,
                    style: {
                      "--89sowa": Pe(E),
                      "--framer-input-border-bottom-width":
                        (O.borderBottomWidth ?? O.borderWidth) + `px`,
                      "--framer-input-border-color": O.borderColor,
                      "--framer-input-border-left-width":
                        (O.borderLeftWidth ?? O.borderWidth) + `px`,
                      "--framer-input-border-right-width":
                        (O.borderRightWidth ?? O.borderWidth) + `px`,
                      "--framer-input-border-style": O.borderStyle,
                      "--framer-input-border-top-width": (O.borderTopWidth ?? O.borderWidth) + `px`,
                      "--framer-input-font-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                      "--framer-input-icon-color": `rgb(153, 153, 153)`,
                      "--framer-input-placeholder-color": `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184))`,
                    },
                    type: b,
                    variants: {
                      e4Woc_Mu6: {
                        "--framer-input-border-bottom-width": `1px`,
                        "--framer-input-border-color": `var(--token-58773525-ff09-4bcb-8c8e-542df27cf2f8, rgb(0, 191, 121))`,
                        "--framer-input-border-left-width": `0px`,
                        "--framer-input-border-right-width": `0px`,
                        "--framer-input-border-style": `solid`,
                        "--framer-input-border-top-width": `0px`,
                        "--framer-input-icon-color": void 0,
                        "--framer-input-icon-mask-image": `none`,
                        "--framer-input-placeholder-color": `var(--token-bbb602f6-358c-48d0-aed5-979534cdc97b, rgb(43, 43, 43))`,
                      },
                      zgRUuiSEO: {
                        "--framer-input-placeholder-color": `var(--token-aacc1a20-8b57-48bb-8ac4-bdbac7db300a, rgb(255, 36, 36))`,
                      },
                      zZWOwCF7H: {
                        "--framer-input-border-bottom-width": `1px`,
                        "--framer-input-border-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                        "--framer-input-border-left-width": `0px`,
                        "--framer-input-border-right-width": `0px`,
                        "--framer-input-border-style": `solid`,
                        "--framer-input-border-top-width": `0px`,
                        "--framer-input-icon-color": void 0,
                        "--framer-input-icon-mask-image": `none`,
                        "--framer-input-placeholder-color": `var(--token-bbb602f6-358c-48d0-aed5-979534cdc97b, rgb(43, 43, 43))`,
                      },
                    },
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (He = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-6bIl2.framer-26wc72, .framer-6bIl2 .framer-26wc72 { display: block; }`,
        `.framer-6bIl2.framer-ikkznq { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-end; padding: 0px; position: relative; width: 330px; }`,
        `.framer-6bIl2 .framer-mgy692 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-6bIl2 .framer-1nsc28c { --framer-input-focused-border-color: #d0d5dd; --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 1px; --framer-input-font-family: "Inter"; --framer-input-font-letter-spacing: -0.03em; --framer-input-font-line-height: 1.3em; --framer-input-font-size: 16px; --framer-input-font-weight: 400; --framer-input-padding: var(--89sowa); --framer-input-wrapper-height: auto; flex: none; height: auto; position: relative; width: 100%; }`,
        ...me,
        `.framer-6bIl2[data-border="true"]::after, .framer-6bIl2 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }`,
      ]),
      (J = v(Ve, He, `framer-6bIl2`)),
      (J.displayName = `Input`),
      (J.defaultProps = { height: 77, width: 330 }),
      b(J, {
        variant: {
          options: [`E2jsMdGzO`, `zZWOwCF7H`, `zgRUuiSEO`, `e4Woc_Mu6`],
          optionTitles: [`Deafult`, `Focus`, `Invalid`, `Blur`],
          title: `Variant`,
          type: k.Enum,
        },
        v6foCoe2r: { defaultValue: `Name`, displayTextArea: !1, title: `Lable`, type: k.String },
        rEKlpd7CH: {
          defaultValue: `text`,
          options: [`text`, `textarea`, `email`, `number`, `tel`, `url`, `date`, `time`],
          optionTitles: [
            `Text`,
            `Text Area`,
            `Email`,
            `Number`,
            `Phone Number`,
            `URL`,
            `Date`,
            `Time`,
          ],
          title: `Type`,
          type: k.Enum,
        },
        Y9NMMTRYT: {
          defaultValue: `your name`,
          displayTextArea: !0,
          placeholder: ``,
          title: `Placeholder`,
          type: k.String,
        },
        RKEzFGxLp: { defaultValue: `Name`, title: `Name`, type: k.String },
        rFmygPZkx: { defaultValue: !0, title: `Required`, type: k.Boolean },
        aEFzUWBXu: { defaultValue: `12px`, title: `Padding`, type: k.Padding },
        nDFQefddw: {
          defaultValue: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
          title: `TItle Color`,
          type: k.Color,
        },
        jM0I6beaL: {
          defaultValue: {
            borderBottomWidth: 1,
            borderColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224)) /* {"name":"Content 40"} */`,
            borderLeftWidth: 0,
            borderRightWidth: 0,
            borderStyle: `solid`,
            borderTopWidth: 0,
          },
          title: `Border Color`,
          type: k.Border,
        },
      }),
      E(
        J,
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
          ...S(ge),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var We, Y, Ge, Ke, qe, Je, Ye, Xe, Ze, X, Qe, $e, et, tt, Z, nt, rt, it, Q, at, ot, st, ct, $, lt;
function ut() {
  return (ut = e(() => {
    (u(),
      O(),
      h(),
      t(),
      Ce(),
      _e(),
      be(),
      de(),
      Ue(),
      we(),
      ce(),
      ve(),
      se(),
      Oe(),
      (We = D(A)),
      (Y = y(f.div)),
      (Ge = x(G)),
      (Ke = x(J)),
      (qe = x(U)),
      (Je = x(K)),
      (Ye = x(W)),
      (Xe = {
        lG9M84mfj: `(max-width: 809.98px)`,
        xkTuL2ryZ: `(min-width: 1200px)`,
        zVzKr_HWP: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (Ze = []),
      (X = `framer-WOZvG`),
      (Qe = {
        lG9M84mfj: `framer-v-htgif7`,
        xkTuL2ryZ: `framer-v-1qhnl2w`,
        zVzKr_HWP: `framer-v-n9e4z1`,
      }),
      ($e = (e, t, n) => (e && t ? `position` : n)),
      (et = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 40, delay: 0.4, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (tt = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 160,
      }),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (nt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.2, delay: 0, duration: 0.6, type: `spring` },
        x: 0,
        y: 0,
      }),
      (rt = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 18,
      }),
      (it = (e, t, n) => {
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
      (Q = { Desktop: `xkTuL2ryZ`, Phone: `lG9M84mfj`, Tablet: `zVzKr_HWP` }),
      (at = ({ value: e }) =>
        M()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (ot = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `xkTuL2ryZ`,
      })),
      (st = /*#__PURE__*/ l(function (e, t) {
        let l = d(null),
          u = t ?? l;
        n();
        let { activeLocale: h, contentLocale: g, setLocale: v } = ne(),
          y = ae(),
          { style: b, className: x, layoutId: S, variant: T, ...E } = ot(e),
          D = a(() => ke({}, g), [g]);
        te(D);
        let [O, k] = R(T, Xe, !1),
          ee = C(X, fe, Se, H, De),
          j = i(re)?.isLayoutTemplate,
          M = !!i(p)?.transition?.layout,
          F = $e(j, M),
          B = oe(`koTu4NNFA`),
          V = d(null);
        return (
          ie({}),
          /*#__PURE__*/ c(re.Provider, {
            value: {
              activeVariantId: O,
              humanReadableVariantMap: Q,
              primaryVariantId: `xkTuL2ryZ`,
              variantClassNames: Qe,
            },
            children: /*#__PURE__*/ s(m, {
              id: S ?? `qJ4Vqcweh`,
              children: [
                /*#__PURE__*/ c(at, {
                  value: `html body { background: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ s(f.div, {
                  ...E,
                  className: C(ee, `framer-1qhnl2w`, x),
                  ref: u,
                  style: { ...b },
                  children: [
                    /*#__PURE__*/ c(f.section, {
                      className: `framer-rim5ht`,
                      "data-framer-name": `Contact`,
                      id: B,
                      layout: F,
                      ref: V,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-1d1sn7n`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(Y, {
                            animate: et,
                            className: `framer-1shtx21`,
                            "data-framer-appear-id": `1shtx21`,
                            "data-framer-name": `Contact Image`,
                            initial: tt,
                            optimized: !0,
                            children: /*#__PURE__*/ c(`div`, {
                              className: `framer-ecvvkh`,
                              "data-framer-name": `Image`,
                              children: /*#__PURE__*/ c(z, {
                                breakpoint: O,
                                overrides: {
                                  lG9M84mfj: {
                                    background: {
                                      alt: `Man`,
                                      fit: `fill`,
                                      loading: w((y?.y || 0) + 300),
                                      pixelHeight: 5120,
                                      pixelWidth: 5120,
                                      sizes: `min(${y?.width || `100vw`} - 48px, 1280px)`,
                                      src: `../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-8446a5.jpeg`,
                                      srcSet: `../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-d41365.jpeg 512w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-1e14cd.jpeg 1024w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y.jpeg 2048w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-a578ca.jpeg 4096w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-8446a5.jpeg 5120w`,
                                    },
                                  },
                                  zVzKr_HWP: {
                                    background: {
                                      alt: `Man`,
                                      fit: `fill`,
                                      loading: w((y?.y || 0) + 128),
                                      pixelHeight: 5120,
                                      pixelWidth: 5120,
                                      sizes: `min(${y?.width || `100vw`} - 64px, 1280px)`,
                                      src: `../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-8446a5.jpeg`,
                                      srcSet: `../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-d41365.jpeg 512w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-1e14cd.jpeg 1024w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y.jpeg 2048w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-a578ca.jpeg 4096w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-8446a5.jpeg 5120w`,
                                    },
                                  },
                                },
                                children: /*#__PURE__*/ c(We, {
                                  __framer__adjustPosition: !1,
                                  __framer__offset: 0,
                                  __framer__parallaxTransformEnabled: !0,
                                  __framer__speed: 110,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  background: {
                                    alt: `Man`,
                                    fit: `fill`,
                                    loading: w((y?.y || 0) + 152),
                                    pixelHeight: 5120,
                                    pixelWidth: 5120,
                                    sizes: `min(${y?.width || `100vw`} - 128px, 1280px)`,
                                    src: `../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-8446a5.jpeg`,
                                    srcSet: `../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-d41365.jpeg 512w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-1e14cd.jpeg 1024w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y.jpeg 2048w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-a578ca.jpeg 4096w,../../assets/images/SL0n3LZsLnHc5uEjKxOMZdU86Y-8446a5.jpeg 5120w`,
                                  },
                                  className: `framer-1gqm7fc`,
                                  "data-framer-name": `Image 1`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1fbx5d3`,
                            "data-framer-name": `Contact Box`,
                            children: [
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-tdjube`,
                                "data-framer-name": `Subtitle`,
                                children: /*#__PURE__*/ c(z, {
                                  breakpoint: O,
                                  overrides: {
                                    lG9M84mfj: {
                                      width: `min(${y?.width || `100vw`} - 48px, 1280px)`,
                                      y: (y?.y || 0) + 356,
                                    },
                                    zVzKr_HWP: {
                                      width: `calc(max((min(${y?.width || `100vw`} - 64px, 1280px) - 50px) / 6, 50px) * 2 + 10px)`,
                                      y: (y?.y || 0) + 874,
                                    },
                                  },
                                  children: /*#__PURE__*/ c(I, {
                                    height: 22,
                                    width: `calc(max((min(${y?.width || `100vw`} - 128px, 1280px) - 50px) / 6, 50px) * 2 + 10px)`,
                                    y: (y?.y || 0) + 898,
                                    children: /*#__PURE__*/ c(N, {
                                      className: `framer-1qqjwqr-container`,
                                      nodeId: `d3GpCZHfo`,
                                      scopeId: `qJ4Vqcweh`,
                                      children: /*#__PURE__*/ c(G, {
                                        bvYUJxwf_: `flex-start`,
                                        dg_MYFFcN: `START WITH A STEP`,
                                        height: `100%`,
                                        id: `d3GpCZHfo`,
                                        layoutId: `d3GpCZHfo`,
                                        sfwFpE6pf: !1,
                                        style: { width: `100%` },
                                        uScxfp93T: `(03)`,
                                        variant: Z(`ny16f_1Qt`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ s(Y, {
                                animate: nt,
                                className: `framer-1ggshxd`,
                                "data-framer-appear-id": `1ggshxd`,
                                "data-framer-name": `Content`,
                                initial: rt,
                                optimized: !0,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1oh3ka7`,
                                    "data-framer-name": `Title`,
                                    children: [
                                      /*#__PURE__*/ c(_, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`h1`, {
                                            className: `framer-styles-preset-txvzxa`,
                                            "data-styles-preset": `zAYZkFN3f`,
                                            style: {
                                              "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                            },
                                            children: `Let's Connect`,
                                          }),
                                        }),
                                        className: `framer-1n726k4`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `center`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ c(_, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`h4`, {
                                            className: `framer-styles-preset-9verwv`,
                                            "data-styles-preset": `sh8wTnxQI`,
                                            style: {
                                              "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                            },
                                            children: `Let's connect to create something curated, immersive, and deeply personal together.`,
                                          }),
                                        }),
                                        className: `framer-116hllx`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `center`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ c(L, {
                                    action: `https://api.framer.com/forms/v1/forms/e58a5244-b86e-4bcc-8363-2c7dcecf80a5/submit`,
                                    className: `framer-1x0yuek`,
                                    nodeId: `cxwunZ8nw`,
                                    redirectUrl: { webPageId: `ek3jk_5za` },
                                    children: (e) =>
                                      /*#__PURE__*/ s(o, {
                                        children: [
                                          /*#__PURE__*/ c(z, {
                                            breakpoint: O,
                                            overrides: {
                                              lG9M84mfj: {
                                                width: `min(${y?.width || `100vw`} - 48px, 1280px)`,
                                                y: (y?.y || 0) + 578,
                                              },
                                              zVzKr_HWP: {
                                                width: `calc(max((min(${y?.width || `100vw`} - 64px, 1280px) - 50px) / 6, 50px) * 4 + 30px)`,
                                                y: (y?.y || 0) + 1054,
                                              },
                                            },
                                            children: /*#__PURE__*/ c(I, {
                                              height: 77,
                                              width: `calc(max((min(${y?.width || `100vw`} - 128px, 1280px) - 50px) / 6, 50px) * 4 + 30px)`,
                                              y: (y?.y || 0) + 1078,
                                              children: /*#__PURE__*/ c(N, {
                                                className: `framer-9lplzh-container`,
                                                "data-framer-name": `Email`,
                                                name: `Email`,
                                                nodeId: `MMsXSUxsi`,
                                                scopeId: `qJ4Vqcweh`,
                                                children: /*#__PURE__*/ c(z, {
                                                  breakpoint: O,
                                                  overrides: {
                                                    lG9M84mfj: { aEFzUWBXu: `12px` },
                                                    zVzKr_HWP: { aEFzUWBXu: `12px` },
                                                  },
                                                  children: /*#__PURE__*/ c(J, {
                                                    aEFzUWBXu: `16px 0px 16px 0px`,
                                                    height: `100%`,
                                                    id: `MMsXSUxsi`,
                                                    jM0I6beaL: {
                                                      borderBottomWidth: 1,
                                                      borderColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                                      borderLeftWidth: 0,
                                                      borderRightWidth: 0,
                                                      borderStyle: `solid`,
                                                      borderTopWidth: 0,
                                                    },
                                                    layoutId: `MMsXSUxsi`,
                                                    name: `Email`,
                                                    nDFQefddw: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                    rEKlpd7CH: `text`,
                                                    rFmygPZkx: !0,
                                                    RKEzFGxLp: `Email`,
                                                    style: { width: `100%` },
                                                    v6foCoe2r: `Name`,
                                                    variant: Z(`E2jsMdGzO`),
                                                    width: `100%`,
                                                    Y9NMMTRYT: `Your Name`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ c(z, {
                                            breakpoint: O,
                                            overrides: {
                                              lG9M84mfj: {
                                                width: `min(${y?.width || `100vw`} - 48px, 1280px)`,
                                                y: (y?.y || 0) + 695,
                                              },
                                              zVzKr_HWP: {
                                                width: `calc(max((min(${y?.width || `100vw`} - 64px, 1280px) - 50px) / 6, 50px) * 4 + 30px)`,
                                                y: (y?.y || 0) + 1171,
                                              },
                                            },
                                            children: /*#__PURE__*/ c(I, {
                                              height: 77,
                                              width: `calc(max((min(${y?.width || `100vw`} - 128px, 1280px) - 50px) / 6, 50px) * 4 + 30px)`,
                                              y: (y?.y || 0) + 1195,
                                              children: /*#__PURE__*/ c(N, {
                                                className: `framer-15xb2he-container`,
                                                "data-framer-name": `Email`,
                                                name: `Email`,
                                                nodeId: `JoFjlJggp`,
                                                scopeId: `qJ4Vqcweh`,
                                                children: /*#__PURE__*/ c(z, {
                                                  breakpoint: O,
                                                  overrides: {
                                                    lG9M84mfj: { aEFzUWBXu: `12px` },
                                                    zVzKr_HWP: { aEFzUWBXu: `12px` },
                                                  },
                                                  children: /*#__PURE__*/ c(J, {
                                                    aEFzUWBXu: `16px 0px 16px 0px`,
                                                    height: `100%`,
                                                    id: `JoFjlJggp`,
                                                    jM0I6beaL: {
                                                      borderBottomWidth: 1,
                                                      borderColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                                      borderLeftWidth: 0,
                                                      borderRightWidth: 0,
                                                      borderStyle: `solid`,
                                                      borderTopWidth: 0,
                                                    },
                                                    layoutId: `JoFjlJggp`,
                                                    name: `Email`,
                                                    nDFQefddw: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                    rEKlpd7CH: `email`,
                                                    rFmygPZkx: !0,
                                                    RKEzFGxLp: `Email`,
                                                    style: { width: `100%` },
                                                    v6foCoe2r: `Email`,
                                                    variant: Z(`E2jsMdGzO`),
                                                    width: `100%`,
                                                    Y9NMMTRYT: `Your Email`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ c(z, {
                                            breakpoint: O,
                                            overrides: {
                                              lG9M84mfj: {
                                                width: `min(${y?.width || `100vw`} - 48px, 1280px)`,
                                                y: (y?.y || 0) + 812,
                                              },
                                              zVzKr_HWP: {
                                                width: `calc(max((min(${y?.width || `100vw`} - 64px, 1280px) - 50px) / 6, 50px) * 4 + 30px)`,
                                                y: (y?.y || 0) + 1288,
                                              },
                                            },
                                            children: /*#__PURE__*/ c(I, {
                                              height: 77,
                                              width: `calc(max((min(${y?.width || `100vw`} - 128px, 1280px) - 50px) / 6, 50px) * 4 + 30px)`,
                                              y: (y?.y || 0) + 1312,
                                              children: /*#__PURE__*/ c(N, {
                                                className: `framer-19t7fr9-container`,
                                                "data-framer-name": `Email`,
                                                name: `Email`,
                                                nodeId: `IuUsOm0p5`,
                                                scopeId: `qJ4Vqcweh`,
                                                children: /*#__PURE__*/ c(z, {
                                                  breakpoint: O,
                                                  overrides: {
                                                    lG9M84mfj: { aEFzUWBXu: `12px` },
                                                    zVzKr_HWP: { aEFzUWBXu: `12px` },
                                                  },
                                                  children: /*#__PURE__*/ c(J, {
                                                    aEFzUWBXu: `16px 0px 16px 0px`,
                                                    height: `100%`,
                                                    id: `IuUsOm0p5`,
                                                    jM0I6beaL: {
                                                      borderBottomWidth: 1,
                                                      borderColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                                      borderLeftWidth: 0,
                                                      borderRightWidth: 0,
                                                      borderStyle: `solid`,
                                                      borderTopWidth: 0,
                                                    },
                                                    layoutId: `IuUsOm0p5`,
                                                    name: `Email`,
                                                    nDFQefddw: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                    rEKlpd7CH: `textarea`,
                                                    rFmygPZkx: !0,
                                                    RKEzFGxLp: `Email`,
                                                    style: { width: `100%` },
                                                    v6foCoe2r: `Message`,
                                                    variant: Z(`E2jsMdGzO`),
                                                    width: `100%`,
                                                    Y9NMMTRYT: `Your Message`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ c(z, {
                                            breakpoint: O,
                                            overrides: {
                                              lG9M84mfj: { y: (y?.y || 0) + 929 },
                                              zVzKr_HWP: { y: (y?.y || 0) + 1405 },
                                            },
                                            children: /*#__PURE__*/ c(I, {
                                              height: 42,
                                              y: (y?.y || 0) + 1429,
                                              children: /*#__PURE__*/ c(N, {
                                                className: `framer-8wkzre-container`,
                                                nodeId: `YSLDs4LO0`,
                                                scopeId: `qJ4Vqcweh`,
                                                children: /*#__PURE__*/ c(U, {
                                                  height: `100%`,
                                                  id: `YSLDs4LO0`,
                                                  layoutId: `YSLDs4LO0`,
                                                  type: `submit`,
                                                  variant: it(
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
                                          }),
                                        ],
                                      }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-djl3p1`,
                                    "data-framer-name": `Info Box`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-1vh449j`,
                                        "data-framer-name": `Address`,
                                        children: [
                                          /*#__PURE__*/ s(`div`, {
                                            className: `framer-1xzaunk`,
                                            "data-framer-name": `Content`,
                                            children: [
                                              /*#__PURE__*/ s(`div`, {
                                                className: `framer-1qcogsa`,
                                                "data-framer-name": `Title`,
                                                children: [
                                                  /*#__PURE__*/ c(I, {
                                                    children: /*#__PURE__*/ c(N, {
                                                      className: `framer-1l5sqet-container`,
                                                      isAuthoredByUser: !0,
                                                      isModuleExternal: !0,
                                                      nodeId: `H64jdVnx6`,
                                                      scopeId: `qJ4Vqcweh`,
                                                      children: /*#__PURE__*/ c(K, {
                                                        color: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                        height: `100%`,
                                                        iconSearch: `House`,
                                                        iconSelection: `MapPin`,
                                                        id: `H64jdVnx6`,
                                                        layoutId: `H64jdVnx6`,
                                                        mirrored: !1,
                                                        selectByList: !0,
                                                        style: { height: `100%`, width: `100%` },
                                                        weight: `regular`,
                                                        width: `100%`,
                                                      }),
                                                    }),
                                                  }),
                                                  /*#__PURE__*/ c(_, {
                                                    __fromCanvasComponent: !0,
                                                    children: /*#__PURE__*/ c(r, {
                                                      children: /*#__PURE__*/ c(`h4`, {
                                                        className: `framer-styles-preset-9verwv`,
                                                        "data-styles-preset": `sh8wTnxQI`,
                                                        style: {
                                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                        },
                                                        children: `Address`,
                                                      }),
                                                    }),
                                                    className: `framer-99ho70`,
                                                    fonts: [`Inter`],
                                                    verticalAlignment: `top`,
                                                    withExternalLayout: !0,
                                                  }),
                                                ],
                                              }),
                                              /*#__PURE__*/ c(`div`, {
                                                className: `framer-abjx3d`,
                                                "data-framer-name": `Link`,
                                                children: /*#__PURE__*/ c(_, {
                                                  __fromCanvasComponent: !0,
                                                  children: /*#__PURE__*/ c(r, {
                                                    children: /*#__PURE__*/ c(`p`, {
                                                      className: `framer-styles-preset-16zkny`,
                                                      "data-styles-preset": `dn4SBv53G`,
                                                      style: {
                                                        "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                      },
                                                      children: `49th St. Los Angeles, California(CA), 90011`,
                                                    }),
                                                  }),
                                                  className: `framer-11zavq`,
                                                  fonts: [`Inter`],
                                                  verticalAlignment: `center`,
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ c(`div`, {
                                            className: `framer-mnp8ec`,
                                            "data-framer-name": `Line`,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-1dqud5m`,
                                        "data-framer-name": `Contact`,
                                        children: [
                                          /*#__PURE__*/ s(`div`, {
                                            className: `framer-138qsd8`,
                                            "data-framer-name": `Content`,
                                            children: [
                                              /*#__PURE__*/ s(`div`, {
                                                className: `framer-1tp1k68`,
                                                "data-framer-name": `Title`,
                                                children: [
                                                  /*#__PURE__*/ c(I, {
                                                    children: /*#__PURE__*/ c(N, {
                                                      className: `framer-b68g3x-container`,
                                                      isAuthoredByUser: !0,
                                                      isModuleExternal: !0,
                                                      nodeId: `a7P32dtnc`,
                                                      scopeId: `qJ4Vqcweh`,
                                                      children: /*#__PURE__*/ c(K, {
                                                        color: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                        height: `100%`,
                                                        iconSearch: `House`,
                                                        iconSelection: `Envelope`,
                                                        id: `a7P32dtnc`,
                                                        layoutId: `a7P32dtnc`,
                                                        mirrored: !1,
                                                        selectByList: !0,
                                                        style: { height: `100%`, width: `100%` },
                                                        weight: `regular`,
                                                        width: `100%`,
                                                      }),
                                                    }),
                                                  }),
                                                  /*#__PURE__*/ c(_, {
                                                    __fromCanvasComponent: !0,
                                                    children: /*#__PURE__*/ c(r, {
                                                      children: /*#__PURE__*/ c(`h4`, {
                                                        className: `framer-styles-preset-9verwv`,
                                                        "data-styles-preset": `sh8wTnxQI`,
                                                        style: {
                                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                        },
                                                        children: `Contact`,
                                                      }),
                                                    }),
                                                    className: `framer-hpvtk2`,
                                                    fonts: [`Inter`],
                                                    verticalAlignment: `top`,
                                                    withExternalLayout: !0,
                                                  }),
                                                ],
                                              }),
                                              /*#__PURE__*/ c(`div`, {
                                                className: `framer-v2wqx`,
                                                "data-framer-name": `Link`,
                                                children: /*#__PURE__*/ c(_, {
                                                  __fromCanvasComponent: !0,
                                                  children: /*#__PURE__*/ c(r, {
                                                    children: /*#__PURE__*/ c(`p`, {
                                                      className: `framer-styles-preset-16zkny`,
                                                      "data-styles-preset": `dn4SBv53G`,
                                                      style: {
                                                        "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                                      },
                                                      children: /*#__PURE__*/ c(P, {
                                                        href: `mailto:hello@brog.com`,
                                                        motionChild: !0,
                                                        nodeId: `o4H3pZulh`,
                                                        openInNewTab: !0,
                                                        relValues: [],
                                                        scopeId: `qJ4Vqcweh`,
                                                        smoothScroll: !1,
                                                        children: /*#__PURE__*/ c(f.a, {
                                                          className: `framer-styles-preset-10aea00`,
                                                          "data-styles-preset": `binryo3rg`,
                                                          children: `Hello@brog.com`,
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                  className: `framer-bch4ra`,
                                                  fonts: [`Inter`],
                                                  verticalAlignment: `center`,
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ c(`div`, {
                                            className: `framer-dmm1yv`,
                                            "data-framer-name": `Line`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-o9wh7w`,
                            "data-framer-name": `Team & Office`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-x98s67`,
                                "data-framer-name": `The Office`,
                                children: [
                                  /*#__PURE__*/ c(z, {
                                    breakpoint: O,
                                    overrides: {
                                      lG9M84mfj: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          loading: w((y?.y || 0) + 1549),
                                          pixelHeight: 1200,
                                          pixelWidth: 840,
                                          sizes: `min(${y?.width || `100vw`} - 48px, 1280px)`,
                                          src: `../../assets/images/04amVnvBHlmBhxordNiyRXcvqM-adcc08.png`,
                                          srcSet: `../../assets/images/04amVnvBHlmBhxordNiyRXcvqM.png 716w,../../assets/images/04amVnvBHlmBhxordNiyRXcvqM-adcc08.png 840w`,
                                        },
                                      },
                                      zVzKr_HWP: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          loading: w((y?.y || 0) + 2025),
                                          pixelHeight: 1200,
                                          pixelWidth: 840,
                                          sizes: `max((min(${y?.width || `100vw`} - 64px, 1280px) - 10px) / 2, 1px)`,
                                          src: `../../assets/images/04amVnvBHlmBhxordNiyRXcvqM-adcc08.png`,
                                          srcSet: `../../assets/images/04amVnvBHlmBhxordNiyRXcvqM.png 716w,../../assets/images/04amVnvBHlmBhxordNiyRXcvqM-adcc08.png 840w`,
                                        },
                                      },
                                    },
                                    children: /*#__PURE__*/ c(A, {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        loading: w((y?.y || 0) + 2049),
                                        pixelHeight: 1200,
                                        pixelWidth: 840,
                                        sizes: `max((min(${y?.width || `100vw`} - 128px, 1280px) - 10px) / 2, 1px)`,
                                        src: `../../assets/images/04amVnvBHlmBhxordNiyRXcvqM-adcc08.png`,
                                        srcSet: `../../assets/images/04amVnvBHlmBhxordNiyRXcvqM.png 716w,../../assets/images/04amVnvBHlmBhxordNiyRXcvqM-adcc08.png 840w`,
                                      },
                                      className: `framer-f48mxc`,
                                      "data-framer-name": `Image`,
                                    }),
                                  }),
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-1abqtb5`,
                                    "data-framer-name": `Text`,
                                    children: /*#__PURE__*/ c(_, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-16zkny`,
                                          "data-styles-preset": `dn4SBv53G`,
                                          children: `The Office / 2025`,
                                        }),
                                      }),
                                      className: `framer-19028pp`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1al1ys5`,
                                "data-framer-name": `The Team`,
                                children: [
                                  /*#__PURE__*/ c(z, {
                                    breakpoint: O,
                                    overrides: {
                                      lG9M84mfj: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          loading: w((y?.y || 0) + 2037),
                                          pixelHeight: 1200,
                                          pixelWidth: 840,
                                          sizes: `min(${y?.width || `100vw`} - 48px, 1280px)`,
                                          src: `../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg-b6d9fe.png`,
                                          srcSet: `../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg.png 716w,../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg-b6d9fe.png 840w`,
                                        },
                                      },
                                      zVzKr_HWP: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          loading: w((y?.y || 0) + 2025),
                                          pixelHeight: 1200,
                                          pixelWidth: 840,
                                          sizes: `max((min(${y?.width || `100vw`} - 64px, 1280px) - 10px) / 2, 1px)`,
                                          src: `../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg-b6d9fe.png`,
                                          srcSet: `../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg.png 716w,../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg-b6d9fe.png 840w`,
                                        },
                                      },
                                    },
                                    children: /*#__PURE__*/ c(A, {
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        loading: w((y?.y || 0) + 2049),
                                        pixelHeight: 1200,
                                        pixelWidth: 840,
                                        sizes: `max((min(${y?.width || `100vw`} - 128px, 1280px) - 10px) / 2, 1px)`,
                                        src: `../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg-b6d9fe.png`,
                                        srcSet: `../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg.png 716w,../../assets/images/PIbRHF6XcYb7rWjIICcekI1HFDg-b6d9fe.png 840w`,
                                      },
                                      className: `framer-5tjsm9`,
                                      "data-framer-name": `Image`,
                                    }),
                                  }),
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-dpyyyv`,
                                    "data-framer-name": `Text`,
                                    children: /*#__PURE__*/ c(_, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-16zkny`,
                                          "data-styles-preset": `dn4SBv53G`,
                                          children: `The Team / 2025`,
                                        }),
                                      }),
                                      className: `framer-sragfs`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ c(I, {
                      children: /*#__PURE__*/ c(N, {
                        className: `framer-q878p7-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: F,
                        nodeId: `FqnKHl5yM`,
                        scopeId: `qJ4Vqcweh`,
                        children: /*#__PURE__*/ c(W, {
                          height: `100%`,
                          id: `FqnKHl5yM`,
                          intensity: 10,
                          layoutId: `FqnKHl5yM`,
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
      (ct = [
        `.framer-WOZvG.framer-1k9k1gj, .framer-WOZvG .framer-1k9k1gj { display: block; }`,
        `.framer-WOZvG.framer-1qhnl2w { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); cursor: default; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1200px; }`,
        `.framer-WOZvG .framer-rim5ht { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: center; overflow: visible; padding: 152px 64px 152px 64px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-WOZvG .framer-1d1sn7n { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: center; max-width: 1280px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1shtx21 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); z-index: 1; }`,
        `.framer-WOZvG .framer-ecvvkh { align-content: center; align-items: center; border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 690px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-WOZvG .framer-1gqm7fc { bottom: -552px; flex: none; height: 180%; left: calc(50.00000000000002% - 100% / 2); overflow: hidden; position: absolute; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
        `.framer-WOZvG .framer-1fbx5d3 { display: grid; flex: none; gap: 20px 10px; grid-auto-rows: min-content; grid-template-columns: repeat(6, minmax(50px, 1fr)); grid-template-rows: repeat(1, min-content); height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-tdjube { align-content: center; align-items: center; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; grid-column: span 2; height: min-content; justify-content: center; justify-self: start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1qqjwqr-container, .framer-WOZvG .framer-9lplzh-container, .framer-WOZvG .framer-15xb2he-container, .framer-WOZvG .framer-19t7fr9-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1ggshxd { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; grid-column: span 4; height: min-content; justify-content: flex-start; justify-self: start; overflow: hidden; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-WOZvG .framer-1oh3ka7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1n726k4, .framer-WOZvG .framer-116hllx { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-WOZvG .framer-1x0yuek { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-8wkzre-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-WOZvG .framer-djl3p1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1vh449j, .framer-WOZvG .framer-1dqud5m { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 24px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1xzaunk, .framer-WOZvG .framer-138qsd8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1qcogsa, .framer-WOZvG .framer-1tp1k68 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-1l5sqet-container, .framer-WOZvG .framer-b68g3x-container { flex: none; height: 24px; position: relative; width: 24px; }`,
        `.framer-WOZvG .framer-99ho70, .framer-WOZvG .framer-11zavq, .framer-WOZvG .framer-hpvtk2, .framer-WOZvG .framer-bch4ra { --framer-paragraph-spacing: 0px; flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-WOZvG .framer-abjx3d, .framer-WOZvG .framer-v2wqx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-mnp8ec, .framer-WOZvG .framer-dmm1yv { background-color: var(--token-61554433-7bdb-4b29-9de8-221add126b06, #ffffff); flex: none; height: 1px; opacity: 0.65; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-o9wh7w, .framer-WOZvG .framer-1abqtb5, .framer-WOZvG .framer-dpyyyv { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-WOZvG .framer-x98s67, .framer-WOZvG .framer-1al1ys5 { align-content: center; align-items: center; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-WOZvG .framer-f48mxc, .framer-WOZvG .framer-5tjsm9 { border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; flex: 1 0 0px; height: 1px; min-height: 510px; overflow: hidden; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-WOZvG .framer-19028pp, .framer-WOZvG .framer-sragfs { flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-WOZvG .framer-q878p7-container { flex: none; height: auto; position: relative; width: auto; z-index: 0; }`,
        ...pe,
        ...ye,
        ...le,
        ...Te,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-WOZvG.framer-1qhnl2w { width: 810px; } .framer-WOZvG .framer-rim5ht { padding: 128px 32px 128px 32px; } .framer-WOZvG .framer-1gqm7fc { bottom: unset; top: calc(90.00000000000003% - 180% / 2); } .framer-WOZvG .framer-f48mxc, .framer-WOZvG .framer-5tjsm9 { min-height: 440px; }}`,
        `@media (max-width: 809.98px) { .framer-WOZvG.framer-1qhnl2w { width: 390px; } .framer-WOZvG .framer-rim5ht { order: 1; padding: 100px 24px 100px 24px; } .framer-WOZvG .framer-1shtx21 { align-content: flex-start; align-items: flex-start; } .framer-WOZvG .framer-ecvvkh { height: min-content; min-height: 500px; } .framer-WOZvG .framer-1gqm7fc { bottom: unset; height: 100%; top: calc(50.00000000000002% - 100% / 2); } .framer-WOZvG .framer-1fbx5d3 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; } .framer-WOZvG .framer-tdjube, .framer-WOZvG .framer-1ggshxd { align-self: unset; } .framer-WOZvG .framer-o9wh7w { flex-direction: column; } .framer-WOZvG .framer-x98s67, .framer-WOZvG .framer-1al1ys5 { flex: none; width: 100%; } .framer-WOZvG .framer-f48mxc, .framer-WOZvG .framer-5tjsm9 { min-height: 440px; } .framer-WOZvG .framer-q878p7-container { order: 0; }}`,
      ]),
      ($ = v(st, ct, `framer-WOZvG`)),
      ($.displayName = `Contact`),
      ($.defaultProps = { height: 3513, width: 1200 }),
      E(
        $,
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
          ...Ge,
          ...Ke,
          ...qe,
          ...Je,
          ...Ye,
          ...S(V),
          ...S(xe),
          ...S(he),
          ...S(Ee),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => j([() => g(G, {}, t), () => g(J, {}, t), () => g(U, {}, t)], t),
      }),
      (lt = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerqJ4Vqcweh`,
            slots: [],
            annotations: {
              framerContractVersion: `1`,
              framerComponentViewportWidth: `true`,
              framerColorSyntax: `true`,
              framerImmutableVariables: `true`,
              framerScrollSections: `{"koTu4NNFA":{"pattern":":koTu4NNFA","name":"works"}}`,
              framerAutoSizeImages: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerIntrinsicHeight: `3513`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"zVzKr_HWP":{"layout":["fixed","auto"]},"lG9M84mfj":{"layout":["fixed","auto"]}}}`,
              framerDisplayContentsDiv: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerResponsiveScreen: `true`,
              framerIntrinsicWidth: `1200`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
ut();
export { lt as __FramerMetadata__, $ as default, Ze as queryParamNames };
//# sourceMappingURL=5twlO4N2Z_WGXqFk3lDcdnVrBiw19rP4KiKSFXbM8Ks.DOSX6ol0.mjs.map
