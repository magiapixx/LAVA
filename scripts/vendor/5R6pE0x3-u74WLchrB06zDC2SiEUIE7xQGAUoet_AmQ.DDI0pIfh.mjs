import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  E as n,
  L as r,
  N as i,
  P as a,
  l as o,
  o as s,
  p as c,
  s as l,
  x as u,
} from "./react.BKFLdfXh.mjs";
import { S as d, a as f, r as ee, t as te } from "./motion.DKKTQDVQ.mjs";
import {
  A as p,
  C as ne,
  Ct as re,
  E as m,
  I as h,
  L as g,
  O as _,
  S as ie,
  T as v,
  Tt as y,
  W as b,
  a as x,
  bt as ae,
  et as S,
  ft as oe,
  gt as se,
  ht as ce,
  i as C,
  l as w,
  lt as le,
  r as T,
  st as ue,
  ut as de,
  y as E,
  yt as fe,
} from "./framer.VMGgtUFg.mjs";
import {
  F as D,
  G as pe,
  I as O,
  J as k,
  K as A,
  N as me,
  P as j,
  q as M,
} from "./toplevel-deps.3PgXd2QL.mjs";
import { n as he, t as N } from "./shared-lib.BhHcYk7Q.mjs";
import { n as ge, t as P } from "./TWad18N7l.C6vqXBCm.mjs";
import { n as _e, r as ve } from "./AkY25b8zJ.CtntRFKU.mjs";
function F(e) {
  let {
      images: t,
      imageWidth: n,
      imageHeight: r,
      rotateSpeed: i,
      translateZ: a,
      borderRadius: c,
      showBackface: l,
    } = e,
    u = Math.max(t.length, 6),
    d = 360 / u,
    f = [
      ...t,
      ...Array.from(
        { length: u - t.length },
        (e, t) => `https://picsum.photos/200/120?random=${t}`
      ),
    ];
  return /*#__PURE__*/ o(`div`, {
    style: {
      width: `100%`,
      height: `100%`,
      position: `relative`,
      perspective: `1000px`,
      overflow: `hidden`,
      zIndex: 0,
      pointerEvents: `auto`,
    },
    children: [
      /*#__PURE__*/ s(`style`, {
        children: `
          @keyframes rotation {
            from { transform: rotateY(0deg); }
            to { transform: rotateY(360deg); }
          }

          .carousel {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            transform-style: preserve-3d;
            transform-origin: center center;
            animation: rotation ${i}s infinite linear;
          }

          .carousel figure {
            position: absolute;
            margin: 0;
            top: 50%;
            left: 50%;
            transform-origin: center center;
            overflow: hidden;
            transition: transform 0.5s ease;
            backface-visibility: ${l ? `visible` : `hidden`};
          }

          .carousel figure img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: all 0.5s ease;
            backface-visibility: ${l ? `visible` : `hidden`};
          }
        `,
      }),
      /*#__PURE__*/ s(`div`, {
        className: `carousel`,
        children: f.map((e, t) => {
          let i = `
            translate(-50%, -50%)
            rotateY(${t * d}deg)
            translateZ(${a}px)
          `;
          return /*#__PURE__*/ s(
            `figure`,
            {
              style: { width: n, height: r, transform: i, borderRadius: c },
              children: /*#__PURE__*/ s(`img`, {
                src: e,
                alt: `carousel-${t}`,
                style: { borderRadius: c },
              }),
            },
            t
          );
        }),
      }),
    ],
  });
}
function I() {
  return (I = e(() => {
    (l(),
      b(),
      (F.defaultProps = { width: 1200, height: 400 }),
      m(F, {
        images: {
          type: x.Array,
          propertyControl: { type: x.Image },
          defaultValue: [
            `https://picsum.photos/200/120?random=1`,
            `https://picsum.photos/200/120?random=2`,
            `https://picsum.photos/200/120?random=3`,
            `https://picsum.photos/200/120?random=4`,
            `https://picsum.photos/200/120?random=5`,
            `https://picsum.photos/200/120?random=6`,
          ],
        },
        imageWidth: { type: x.Number, defaultValue: 186, min: 50, max: 300 },
        imageHeight: { type: x.Number, defaultValue: 116, min: 50, max: 300 },
        rotateSpeed: { type: x.Number, defaultValue: 20, min: 1, max: 60, unit: `s` },
        translateZ: { type: x.Number, defaultValue: 288, min: 100, max: 800, unit: `px` },
        borderRadius: { type: x.Number, defaultValue: 5, min: 0, max: 50, unit: `px` },
        showBackface: { type: x.Boolean, defaultValue: !0, title: `Show Backface` },
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, ye, Q, be;
function $() {
  return ($ = e(() => {
    (l(),
      b(),
      te(),
      t(),
      he(),
      ge(),
      I(),
      k(),
      O(),
      _e(),
      (L = h(F)),
      (R = y(d.div)),
      (z = h(P)),
      (B = h(N)),
      (V = {
        L3WI0Yp1O: `(min-width: 810px) and (max-width: 1199.98px)`,
        qvcSreI2v: `(min-width: 1200px)`,
        So1CzqSDx: `(max-width: 809.98px)`,
      }),
      (H = []),
      (U = `framer-8zGYq`),
      (W = {
        L3WI0Yp1O: `framer-v-1tw0jd9`,
        qvcSreI2v: `framer-v-17399pw`,
        So1CzqSDx: `framer-v-1v5ag1i`,
      }),
      (G = (e, t, n) => (e && t ? `position` : n)),
      (K = {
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
      (q = { damping: 100, delay: 0.1, mass: 3, stiffness: 500, type: `spring` }),
      (J = { Desktop: `qvcSreI2v`, Phone: `So1CzqSDx`, Tablet: `L3WI0Yp1O` }),
      (Y = ({ value: e }) =>
        oe()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (X = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: J[r.variant] ?? r.variant ?? `qvcSreI2v`,
      })),
      (Z = /*#__PURE__*/ c(function (e, t) {
        let c = u(null),
          l = t ?? c;
        n();
        let { activeLocale: te, contentLocale: p, setLocale: re } = ce(),
          m = ue(),
          { style: h, className: g, layoutId: v, variant: y, ...b } = X(e),
          x = a(() => ve({}, p), [p]);
        se(x);
        let [S, oe] = de(y, V, !1),
          D = _(U, me, pe),
          O = i(w)?.isLayoutTemplate,
          k = !!i(f)?.transition?.layout,
          A = G(O, k),
          j = fe(`dUsBFRpEE`),
          M = u(null);
        return (
          ae(),
          le({}),
          /*#__PURE__*/ s(w.Provider, {
            value: {
              activeVariantId: S,
              humanReadableVariantMap: J,
              primaryVariantId: `qvcSreI2v`,
              variantClassNames: W,
            },
            children: /*#__PURE__*/ o(ee, {
              id: v ?? `AkY25b8zJ`,
              children: [
                /*#__PURE__*/ s(Y, {
                  value: `html body { background: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ o(d.div, {
                  ...b,
                  className: _(D, `framer-17399pw`, g),
                  ref: l,
                  style: { ...h },
                  children: [
                    /*#__PURE__*/ s(d.section, {
                      className: `framer-1pjuo38`,
                      "data-framer-name": `Numbers`,
                      id: j,
                      layout: A,
                      ref: M,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-3pubcn`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-4d1xfa`,
                          "data-framer-name": `Content`,
                          children: [
                            /*#__PURE__*/ s(T, {
                              children: /*#__PURE__*/ s(C, {
                                className: `framer-dj2132-container`,
                                "data-framer-name": `404 `,
                                isAuthoredByUser: !0,
                                name: `404 `,
                                nodeId: `bd7EhDXXL`,
                                scopeId: `AkY25b8zJ`,
                                children: /*#__PURE__*/ s(E, {
                                  breakpoint: S,
                                  overrides: {
                                    So1CzqSDx: {
                                      imageHeight: 153,
                                      imageWidth: 145,
                                      translateZ: 140,
                                    },
                                  },
                                  children: /*#__PURE__*/ s(F, {
                                    borderRadius: 6,
                                    height: `100%`,
                                    id: `bd7EhDXXL`,
                                    imageHeight: 160,
                                    images: [
                                      `https://framerusercontent.com/images/tDcQk3PNdxnUtM8VdIjNG2raJNM.png?width=512&height=358`,
                                      `https://framerusercontent.com/images/ZuLxk33e2dYDMJw39wmBpPW26I.png?width=717&height=1024`,
                                      `https://framerusercontent.com/images/7nlhE1BusXSuxQ2l7is1v6XYAbw.png?width=1024&height=1024`,
                                      `https://framerusercontent.com/images/K3NGfXYJHROlQRlD9jW8EftPWM.png?width=832&height=1248`,
                                      `https://framerusercontent.com/images/dQEnsH5FGug0M9F5mGQEgCMLM.png?width=1024&height=1024`,
                                      `https://framerusercontent.com/images/FHwMSY6PHObuRC9CXXQdsM9pfCU.png?width=1024&height=1024`,
                                    ],
                                    imageWidth: 220,
                                    layoutId: `bd7EhDXXL`,
                                    name: `404 `,
                                    rotateSpeed: 22,
                                    showBackface: !0,
                                    style: { height: `100%`, width: `100%` },
                                    translateZ: 209,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ o(R, {
                              __framer__animate: { transition: q },
                              __framer__animateOnce: !0,
                              __framer__enter: K,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0.5,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              className: `framer-1wkp743`,
                              "data-framer-name": `Text`,
                              children: [
                                /*#__PURE__*/ s(ne, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`h1`, {
                                      className: `framer-styles-preset-txvzxa`,
                                      "data-styles-preset": `zAYZkFN3f`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                      },
                                      children: `404 Not Found`,
                                    }),
                                  }),
                                  className: `framer-1m1glrr`,
                                  "data-framer-name": `Text`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(ne, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: [
                                      /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-16zkny`,
                                        "data-styles-preset": `dn4SBv53G`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                        },
                                        children: `Oops! Looks like you’ve wandered off the map. Let’s get you back on track\xA0`,
                                      }),
                                      /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-16zkny`,
                                        "data-styles-preset": `dn4SBv53G`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                        },
                                        children: ` head home and explore from there!`,
                                      }),
                                    ],
                                  }),
                                  className: `framer-xpbni2`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s(ie, {
                              links: [
                                { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ s(E, {
                                  breakpoint: S,
                                  overrides: {
                                    L3WI0Yp1O: { y: (m?.y || 0) + 722 },
                                    So1CzqSDx: { y: (m?.y || 0) + 702 },
                                  },
                                  children: /*#__PURE__*/ s(T, {
                                    height: 47,
                                    y: (m?.y || 0) + 742,
                                    children: /*#__PURE__*/ s(C, {
                                      className: `framer-14tlht9-container`,
                                      nodeId: `N5YUmk3ct`,
                                      scopeId: `AkY25b8zJ`,
                                      children: /*#__PURE__*/ s(E, {
                                        breakpoint: S,
                                        overrides: {
                                          L3WI0Yp1O: { pGUtmtZhY: e[1] },
                                          So1CzqSDx: { pGUtmtZhY: e[2] },
                                        },
                                        children: /*#__PURE__*/ s(P, {
                                          b6vIWEiPv: !0,
                                          clOaLmj7A: `8px 16px 8px 16px`,
                                          dAdCu1svV: `Go to home page`,
                                          FaQdwK_QD: !1,
                                          height: `100%`,
                                          id: `N5YUmk3ct`,
                                          layoutId: `N5YUmk3ct`,
                                          NA35LJfmc: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          NBrtDUZKw: `ArrowRight`,
                                          oELawCxrt: {
                                            borderColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                            borderStyle: `solid`,
                                            borderWidth: 1.5,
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
                      }),
                    }),
                    /*#__PURE__*/ s(T, {
                      children: /*#__PURE__*/ s(C, {
                        className: `framer-1lvofy5-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: A,
                        nodeId: `IbBY9iOSZ`,
                        scopeId: `AkY25b8zJ`,
                        children: /*#__PURE__*/ s(N, {
                          height: `100%`,
                          id: `IbBY9iOSZ`,
                          intensity: 10,
                          layoutId: `IbBY9iOSZ`,
                          width: `100%`,
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (ye = [
        `.framer-8zGYq.framer-1ei0un4, .framer-8zGYq .framer-1ei0un4 { display: block; }`,
        `.framer-8zGYq.framer-17399pw { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); cursor: default; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1200px; }`,
        `.framer-8zGYq .framer-1pjuo38 { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 160px 64px 160px 64px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-8zGYq .framer-3pubcn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; max-width: 1280px; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-8zGYq .framer-4d1xfa { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 539px; justify-content: center; overflow: visible; padding: 0px 0px 20px 0px; position: relative; width: 100%; }`,
        `.framer-8zGYq .framer-dj2132-container { flex: 1 0 0px; height: 1px; min-height: 240px; position: relative; width: 100%; }`,
        `.framer-8zGYq .framer-1wkp743 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-8zGYq .framer-1m1glrr, .framer-8zGYq .framer-xpbni2 { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-8zGYq .framer-14tlht9-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-8zGYq .framer-1lvofy5-container { flex: none; height: auto; position: relative; width: auto; z-index: 0; }`,
        ...j,
        ...A,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-8zGYq.framer-17399pw { width: 810px; } .framer-8zGYq .framer-1pjuo38 { padding: 140px 32px 140px 32px; } .framer-8zGYq .framer-3pubcn { gap: 24px; } .framer-8zGYq .framer-4d1xfa { order: 0; }}`,
        `@media (max-width: 809.98px) { .framer-8zGYq.framer-17399pw { width: 390px; } .framer-8zGYq .framer-1pjuo38 { padding: 120px 24px 120px 24px; } .framer-8zGYq .framer-3pubcn { gap: 40px; }}`,
      ]),
      (Q = re(Z, ye, `framer-8zGYq`)),
      (Q.displayName = `Home`),
      (Q.defaultProps = { height: 1749, width: 1200 }),
      v(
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
          ...L,
          ...z,
          ...B,
          ...g(D),
          ...g(M),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = { load: (e, t) => S([() => p(P, {}, t)], t) }),
      (be = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerAkY25b8zJ`,
            slots: [],
            annotations: {
              framerAutoSizeImages: `true`,
              framerDisplayContentsDiv: `false`,
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"L3WI0Yp1O":{"layout":["fixed","auto"]},"So1CzqSDx":{"layout":["fixed","auto"]}}}`,
              framerScrollSections: `{"dUsBFRpEE":{"pattern":":dUsBFRpEE","name":"numbers"}}`,
              framerContractVersion: `1`,
              framerComponentViewportWidth: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerIntrinsicHeight: `1749`,
              framerIntrinsicWidth: `1200`,
              framerColorSyntax: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerResponsiveScreen: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { be as __FramerMetadata__, Q as default, H as queryParamNames };
//# sourceMappingURL=5R6pE0x3-u74WLchrB06zDC2SiEUIE7xQGAUoet_AmQ.DDI0pIfh.mjs.map
