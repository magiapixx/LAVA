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
import { S as d, a as f, r as p, t as m } from "./motion.DKKTQDVQ.mjs";
import {
  C as h,
  Ct as g,
  E as _,
  I as v,
  L as y,
  O as b,
  St as ee,
  T as x,
  W as S,
  a as C,
  ht as te,
  m as ne,
  ot as re,
  r as w,
  st as T,
  w as E,
  z as D,
} from "./framer.VMGgtUFg.mjs";
import { B as O, L as ie, R as k, S as A, x as j, z as M } from "./toplevel-deps.3PgXd2QL.mjs";
import { n as N, t as P } from "./Phosphor.UVpmsV0R.mjs";
function F(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (l(),
      S(),
      m(),
      t(),
      N(),
      A(),
      O(),
      (I = v(j)),
      (L = D(P)),
      (R = { fKebbYZv8: { hover: !0, pressed: !0 } }),
      (z = `framer-j01zZ`),
      (B = { fKebbYZv8: `framer-v-4583v4` }),
      (V = (e) => {
        if (typeof e != `number`) return e;
        if (Number.isFinite(e)) return Math.max(0, e) + `px`;
      }),
      (H = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` }),
      (U = (e, t) => `translateX(-50%) ${t}`),
      (W = ({ value: e, children: t }) => {
        let n = i(f),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ s(f.Provider, { value: o, children: t });
      }),
      (G = d.create(r)),
      (K = ({
        background: e,
        border: t,
        click: n,
        height: r,
        icon: i,
        id: a,
        input: o,
        link: s,
        newTab: c,
        padding: l,
        smoothScroll: u,
        visible: d,
        width: f,
        ...p
      }) => ({
        ...p,
        b6vIWEiPv: u ?? p.b6vIWEiPv ?? !0,
        clOaLmj7A: l ?? p.clOaLmj7A ?? `8px 16px 8px 16px`,
        dAdCu1svV: o ?? p.dAdCu1svV ?? `More about me`,
        FaQdwK_QD: c ?? p.FaQdwK_QD,
        NA35LJfmc:
          e ??
          p.NA35LJfmc ??
          `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
        NBrtDUZKw: i ?? p.NBrtDUZKw ?? `ArrowRight`,
        oELawCxrt: t ??
          p.oELawCxrt ?? {
            borderColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10)) /* {"name":"Content 100"} */`,
            borderStyle: `solid`,
            borderWidth: 1.5,
          },
        pGUtmtZhY: s ?? p.pGUtmtZhY,
        q__jwmJGK: d ?? p.q__jwmJGK ?? !0,
        qrc2akNte: n ?? p.qrc2akNte,
      })),
      (q = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = /*#__PURE__*/ c(function (e, t) {
        let i = u(null),
          a = t ?? i,
          c = n(),
          { activeLocale: l, setLocale: f } = te();
        T();
        let {
            style: m,
            className: g,
            layoutId: _,
            variant: v,
            dAdCu1svV: y,
            pGUtmtZhY: x,
            FaQdwK_QD: S,
            b6vIWEiPv: C,
            qrc2akNte: D,
            NA35LJfmc: O,
            oELawCxrt: k,
            NBrtDUZKw: A,
            clOaLmj7A: M,
            q__jwmJGK: N,
            ...P
          } = K(e),
          {
            baseVariant: I,
            classNames: L,
            clearLoadingGesture: J,
            gestureHandlers: Y,
            gestureVariant: X,
            isLoading: Z,
            setGestureState: ae,
            setVariant: oe,
            variants: Q,
          } = ee({
            defaultVariant: `fKebbYZv8`,
            enabledGestures: R,
            ref: a,
            variant: v,
            variantClassNames: B,
          }),
          $ = q(e, Q),
          { activeVariantCallback: se, delay: ce } = re(I),
          le = se(async (...e) => {
            if ((ae({ isPressed: !1 }), D && (await D(...e)) === !1)) return !1;
          }),
          ue = b(z, ie);
        return /*#__PURE__*/ s(p, {
          id: _ ?? c,
          children: /*#__PURE__*/ s(G, {
            animate: Q,
            initial: !1,
            children: /*#__PURE__*/ s(W, {
              value: H,
              children: /*#__PURE__*/ s(ne, {
                href: x,
                motionChild: !0,
                nodeId: `fKebbYZv8`,
                openInNewTab: S,
                scopeId: `TWad18N7l`,
                smoothScroll: C,
                children: /*#__PURE__*/ o(d.a, {
                  ...P,
                  ...Y,
                  className: `${b(ue, `framer-4583v4`, g, L)} framer-fjn103`,
                  "data-border": !0,
                  "data-framer-name": `Light`,
                  "data-highlight": !0,
                  layoutDependency: $,
                  layoutId: `fKebbYZv8`,
                  onTap: le,
                  ref: a,
                  style: {
                    "--1vi142e": V(M),
                    "--border-bottom-width": (k.borderBottomWidth ?? k.borderWidth) + `px`,
                    "--border-color": k.borderColor,
                    "--border-left-width": (k.borderLeftWidth ?? k.borderWidth) + `px`,
                    "--border-right-width": (k.borderRightWidth ?? k.borderWidth) + `px`,
                    "--border-style": k.borderStyle,
                    "--border-top-width": (k.borderTopWidth ?? k.borderWidth) + `px`,
                    backgroundColor: O,
                    borderBottomLeftRadius: 100,
                    borderBottomRightRadius: 100,
                    borderTopLeftRadius: 100,
                    borderTopRightRadius: 100,
                    ...m,
                  },
                  variants: {
                    "fKebbYZv8-hover": {
                      backgroundColor: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                    },
                    "fKebbYZv8-pressed": {
                      backgroundColor: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                    },
                  },
                  ...F(
                    {
                      "fKebbYZv8-hover": { "data-framer-name": void 0 },
                      "fKebbYZv8-pressed": { "data-framer-name": void 0 },
                    },
                    I,
                    X
                  ),
                  children: [
                    /*#__PURE__*/ s(h, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ s(r, {
                        children: /*#__PURE__*/ s(d.p, {
                          className: `framer-styles-preset-kz4is`,
                          "data-styles-preset": `YrK0iTyFl`,
                          style: {
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23)))`,
                          },
                          children: `More about me`,
                        }),
                      }),
                      className: `framer-1jzrly4`,
                      "data-framer-name": `More about me`,
                      fonts: [`Inter`],
                      layoutDependency: $,
                      layoutId: `feoj5uTXD`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                        "--framer-paragraph-spacing": `0px`,
                      },
                      text: y,
                      variants: {
                        "fKebbYZv8-hover": {
                          "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                        },
                        "fKebbYZv8-pressed": {
                          "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                        },
                      },
                      verticalAlignment: `center`,
                      withExternalLayout: !0,
                      ...F(
                        {
                          "fKebbYZv8-hover": {
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(d.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `More about me`,
                              }),
                            }),
                          },
                          "fKebbYZv8-pressed": {
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(d.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `More about me`,
                              }),
                            }),
                          },
                        },
                        I,
                        X
                      ),
                    }),
                    N &&
                      /*#__PURE__*/ s(w, {
                        children: /*#__PURE__*/ s(E, {
                          className: `framer-1q3ilfk-container`,
                          isAuthoredByUser: !0,
                          layoutDependency: $,
                          layoutId: `jeU1F1Kxl-container`,
                          nodeId: `jeU1F1Kxl`,
                          rendersWithMotion: !0,
                          scopeId: `TWad18N7l`,
                          style: { rotate: -45 },
                          variants: { "fKebbYZv8-hover": { rotate: 0 } },
                          children: /*#__PURE__*/ s(j, {
                            color: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0))`,
                            height: `100%`,
                            iconSearch: `House`,
                            iconSelection: A,
                            id: `jeU1F1Kxl`,
                            layoutId: `jeU1F1Kxl`,
                            mirrored: !1,
                            selectByList: !0,
                            style: { height: `100%`, width: `100%` },
                            weight: `regular`,
                            width: `100%`,
                            ...F(
                              {
                                "fKebbYZv8-hover": {
                                  color: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                },
                              },
                              I,
                              X
                            ),
                          }),
                        }),
                      }),
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-1f3mrjx`,
                      "data-framer-name": `Radial`,
                      layoutDependency: $,
                      layoutId: `MRbfS0zO9`,
                      style: {
                        backgroundColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0))`,
                        borderBottomLeftRadius: `50%`,
                        borderBottomRightRadius: `50%`,
                        borderTopLeftRadius: `50%`,
                        borderTopRightRadius: `50%`,
                      },
                      transformTemplate: U,
                      ...F({ "fKebbYZv8-hover": { transformTemplate: void 0 } }, I, X),
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (Y = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-j01zZ.framer-fjn103, .framer-j01zZ .framer-fjn103 { display: block; }`,
        `.framer-j01zZ.framer-4583v4 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: var(--1vi142e); position: relative; text-decoration: none; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-j01zZ .framer-1jzrly4 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-j01zZ .framer-1q3ilfk-container { flex: none; height: 20px; position: relative; width: 20px; }`,
        `.framer-j01zZ .framer-1f3mrjx { aspect-ratio: 1 / 1; bottom: -165px; flex: none; height: var(--framer-aspect-ratio-supported, 155px); left: 50%; overflow: hidden; position: absolute; width: 155px; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
        `.framer-j01zZ.framer-v-4583v4.hover .framer-1jzrly4 { order: 0; z-index: 2; }`,
        `.framer-j01zZ.framer-v-4583v4.hover .framer-1q3ilfk-container { order: 1; z-index: 3; }`,
        `.framer-j01zZ.framer-v-4583v4.hover .framer-1f3mrjx { bottom: -92px; height: var(--framer-aspect-ratio-supported, 254px); left: -37px; order: 2; right: -38px; width: unset; }`,
        ...k,
        `.framer-j01zZ[data-border="true"]::after, .framer-j01zZ [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }`,
      ]),
      (X = g(J, Y, `framer-j01zZ`)),
      (X.displayName = `Button`),
      (X.defaultProps = { height: 47, width: 178 }),
      _(X, {
        dAdCu1svV: {
          defaultValue: `More about me`,
          displayTextArea: !1,
          title: `Input`,
          type: C.String,
        },
        pGUtmtZhY: { title: `Link`, type: C.Link },
        FaQdwK_QD: { defaultValue: !1, title: `New Tab`, type: C.Boolean },
        b6vIWEiPv: { defaultValue: !0, title: `Smooth Scroll`, type: C.Boolean },
        qrc2akNte: { title: `Click`, type: C.EventHandler },
        NA35LJfmc: {
          defaultValue: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
          title: `Background`,
          type: C.Color,
        },
        oELawCxrt: {
          defaultValue: {
            borderColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10)) /* {"name":"Content 100"} */`,
            borderStyle: `solid`,
            borderWidth: 1.5,
          },
          title: `Border`,
          type: C.Border,
        },
        NBrtDUZKw: L?.iconSelection && {
          ...L.iconSelection,
          defaultValue: `ArrowRight`,
          description: void 0,
          hidden: void 0,
          title: `icon`,
        },
        clOaLmj7A: { defaultValue: `8px 16px 8px 16px`, title: `Padding`, type: C.Padding },
        q__jwmJGK: { defaultValue: !0, title: `Visible`, type: C.Boolean },
      }),
      x(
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
          ...I,
          ...y(M),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
export { Z as n, X as t };
//# sourceMappingURL=TWad18N7l.C6vqXBCm.mjs.map
