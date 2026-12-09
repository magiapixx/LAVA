import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  B as t,
  C as n,
  D as r,
  I as i,
  L as a,
  V as o,
  _ as s,
  a as c,
  b as l,
  d as u,
  h as d,
  i as f,
  j as p,
  k as ee,
  n as m,
  r as h,
  t as g,
  v as te,
  x as _,
  z as v,
} from "./react.BKFLdfXh.mjs";
import {
  $ as y,
  At as b,
  G as x,
  H as ne,
  J as S,
  Ot as re,
  Q as C,
  S as w,
  U as ie,
  W as ae,
  X as T,
  _ as oe,
  at as se,
  bt as ce,
  ct as le,
  g as ue,
  ht as E,
  nt as D,
  o as O,
  p as k,
  q as A,
  rt as j,
  u as M,
  xt as N,
} from "./framer.VMGgtUFg.mjs";
import { i as P, n as F, r as I, t as L } from "./toplevel-deps.3PgXd2QL.mjs";
function R({ webPageId: e, children: t, style: n, ...r }) {
  let i = {
      eqea9as_Z: { href: { hash: `:gT0D1WI1q`, webPageId: `augiA20Il` }, refKey: !0 },
      eqPlTLllg: { href: { hash: `:xRmFctSM4`, webPageId: `augiA20Il` }, refKey: !0 },
      FHH1bLg3M: { href: { hash: `:cjdbH6sP_`, webPageId: `augiA20Il` }, refKey: !0 },
      PR1U_nKTp: { href: { hash: `:StvEIReuI`, webPageId: `augiA20Il` }, refKey: !0 },
      WPYD_XSWQ: { href: { hash: `:WiHQPsN4S`, webPageId: `augiA20Il` }, refKey: !0 },
      WwDiRqjsa: { href: { hash: `:b9nn1MVQM`, webPageId: `augiA20Il` }, refKey: !0 },
      z9ywGJw_Y: { href: { hash: `:n65DgDe5n`, webPageId: `augiA20Il` }, refKey: !0 },
    },
    a = N(),
    o = { augiA20Il: i }[e] ?? {};
  switch (e) {
    case `augiA20Il`:
      return u(
        w,
        {
          links: [
            o.eqPlTLllg,
            o.eqea9as_Z,
            o.z9ywGJw_Y,
            o.PR1U_nKTp,
            o.WwDiRqjsa,
            o.WPYD_XSWQ,
            o.FHH1bLg3M,
          ],
        },
        (e) =>
          u(
            L,
            {
              ...o,
              eqea9as_Z: a(e[1]),
              eqPlTLllg: a(e[0]),
              FHH1bLg3M: a(e[6]),
              key: `Template1`,
              PR1U_nKTp: a(e[3]),
              style: n,
              WPYD_XSWQ: a(e[5]),
              WwDiRqjsa: a(e[4]),
              z9ywGJw_Y: a(e[2]),
            },
            t(!0)
          )
      );
    case `qJ4Vqcweh`:
    case `AkY25b8zJ`:
    case `ek3jk_5za`:
    case `hxLZfYJsa`:
    case `J9I54g36o`:
    case `NG0xugzUy`:
      return u(I, { ...o, key: `InnerPage`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function z(e) {
  switch (e) {
    case `augiA20Il`:
      return [
        { hash: `g238xt`, mediaQuery: `(min-width: 1200px)` },
        { hash: `15vnvkm`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `18wzrqf`, mediaQuery: `(max-width: 809.98px)` },
      ];
    case `qJ4Vqcweh`:
    case `AkY25b8zJ`:
    case `ek3jk_5za`:
    case `hxLZfYJsa`:
    case `J9I54g36o`:
    case `NG0xugzUy`:
      return [
        { hash: `80nirp`, mediaQuery: `(min-width: 1200px)` },
        { hash: `1kisfp`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `t88lue`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function B({ routeId: e, pathVariables: t, localeId: n }) {
  return (
    (Z ??= y({
      routes: W,
      routeId: e,
      pathVariables: t,
      localeId: n,
      locales: G,
      collectionUtils: K,
    })),
    Z
  );
}
async function V({
  routeId: e,
  pathVariables: t,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: s,
  contentLocaleId: c,
  shouldResolveInitialRouteContentState: d = !1,
}) {
  (j({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    D(J));
  let m = !Y && W[e].abTestingParentId ? { ...W } : W;
  m !== W && T(m, e);
  let h = W[e].page.preload(),
    g = W[e];
  if (d && s === void 0 && g.collectionId) {
    let n = await B({ routeId: e, pathVariables: t, localeId: i });
    ((c ??= n.contentLocaleId), (r ??= n.canonicalPathVariables));
  }
  let v = u(oe, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: t,
      canonicalPathVariables: r,
      routes: m,
      collectionUtils: K,
      serverDatabaseClient: q,
      framerSiteId: J,
      formFieldSchemaHashes: Q,
      notFoundPage: x(() => import("./5R6pE0x3-u74WLchrB06zDC2SiEUIE7xQGAUoet_AmQ.DDI0pIfh.mjs")),
      isReducedMotion: void 0,
      localeId: i,
      locales: G,
      preserveQueryParams: void 0,
      siteCanonicalURL: void 0,
      EditorBar:
        o === void 0
          ? void 0
          : (() => {
              if (X) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return x(async () => {
                  o.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: le, useLocaleInfo: E, useRouter: ce },
                    react: {
                      createElement: u,
                      Fragment: a,
                      memo: n,
                      useCallback: p,
                      useEffect: l,
                      useRef: _,
                      useState: te,
                      useLayoutEffect: ee,
                    },
                    "react-dom": { createPortal: f },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !1,
      LayoutTemplate: R,
      loadSnippetsModule: new k(
        () => import("./PLuuvY1mxrIrBxbi55myDRKdhr0bX1HvlJFZbRCAGHA.4wlFUda8.mjs")
      ),
      initialCollectionItemId: s,
      initialContentLocaleIdOverride: c,
    }),
    y = u(M, { children: v }),
    b = u(ue, {
      children: y,
      value: {
        global: {
          enter: {
            mask: { angle: 270, type: `wipe`, width: `0%` },
            opacity: 0,
            rotate: 0,
            rotate3d: !1,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            transition: {
              damping: 30,
              delay: 0.5,
              duration: 0.6,
              ease: [0.73, 0, 0.33, 1],
              mass: 1,
              stiffness: 400,
              type: `tween`,
            },
            x: `0px`,
            y: `30%`,
          },
          exit: {
            mask: { angle: 0, type: `wipe`, width: `270%` },
            opacity: 0,
            rotate: 0,
            rotate3d: !1,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            transition: {
              damping: 30,
              delay: 0,
              duration: 0.6,
              ease: [0.73, 0, 0.33, 1],
              mass: 1,
              stiffness: 400,
              type: `tween`,
            },
            x: `0px`,
            y: `-30%`,
          },
        },
        routes: {
          augiA20Il: {
            "*": {
              enter: {
                mask: { angle: 270, type: `wipe`, width: `0%` },
                opacity: 0,
                rotate: 0,
                rotate3d: !1,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                transition: {
                  damping: 30,
                  delay: 0.5,
                  duration: 0.6,
                  ease: [0.73, 0, 0.33, 1],
                  mass: 1,
                  stiffness: 400,
                  type: `tween`,
                },
                x: `0px`,
                y: `30%`,
              },
              exit: {
                mask: { angle: 270, type: `wipe`, width: `0%` },
                opacity: 0,
                rotate: 0,
                rotate3d: !1,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                transition: {
                  damping: 30,
                  delay: 0,
                  duration: 0.6,
                  ease: [0.73, 0, 0.33, 1],
                  mass: 1,
                  stiffness: 400,
                  type: `tween`,
                },
                x: `0px`,
                y: `-30%`,
              },
            },
          },
        },
      },
    });
  return (await h, b);
}
function H() {
  Y && o.__framer_events.push(arguments);
}
async function U(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || o.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    H(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, s, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (s = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = T(W, r)));
    else {
      T(W, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = ne(W, decodeURIComponent(location.pathname), !0, G);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = V({
      routeId: r,
      localeId: a,
      contentLocaleId: s,
      pathVariables: c,
      canonicalPathVariables: l,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    o !== void 0 &&
      (async () => {
        let e = W[r],
          t = G.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          d?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await B({ routeId: r, pathVariables: c, localeId: a })
                ).collectionItemId
              : null
            : d.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          s = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          o.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: J,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: o.location.href,
              hostname: o.location.hostname || null,
              pathname: o.location.pathname || null,
              hash: o.location.hash || null,
              search: o.location.search || null,
              timezone: s,
              locale: l,
            },
            `eager`,
          ]),
          await b({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, {
              detail: {
                framerLocale: t || null,
                abTestId: e?.abTestId,
                abTestingVariantId: e?.abTestingVariantId,
                abTestingVariantName: e?.abTestingVariantName,
                webPageId: r,
              },
            })
          ));
      })();
    let p = await f;
    e
      ? (re(`framer-rewrite-breakpoints`, () => {
          (C(u), o.__framer_onRewriteBreakpoints?.(u));
        }),
        (X ? (e) => e() : i)(() => {
          (S(), se(), g(t, p, { onRecoverableError: n }));
        }))
      : (await A(), h(t, { onRecoverableError: n }).render(p));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    if (
      (v(),
      ae(),
      r(),
      c(),
      m(),
      P(),
      F(),
      (W = {
        augiA20Il: {
          elements: {
            b9nn1MVQM: `why-choose`,
            cjdbH6sP_: `faq`,
            gT0D1WI1q: `numbers`,
            n65DgDe5n: `brands`,
            StvEIReuI: `works`,
            WiHQPsN4S: `service`,
            xRmFctSM4: `introduction`,
          },
          page: x(() => import("./HgmJ2S81rmMhYfpMkYaCGKYI9ZjievfcP2idvsbH9Kw.ifiv4RMi.mjs?v=1")),
          path: `/`,
        },
        qJ4Vqcweh: {
          elements: { koTu4NNFA: `works` },
          page: x(() => import("./5twlO4N2Z_WGXqFk3lDcdnVrBiw19rP4KiKSFXbM8Ks.DOSX6ol0.mjs")),
          path: `/contact`,
        },
        AkY25b8zJ: {
          elements: { dUsBFRpEE: `numbers` },
          page: x(() => import("./5R6pE0x3-u74WLchrB06zDC2SiEUIE7xQGAUoet_AmQ.DDI0pIfh.mjs")),
          path: `/404`,
        },
        ek3jk_5za: {
          elements: { HX62Paq6q: `thanks` },
          page: x(() => import("./VNV6dugN6WVsRk0x9FbA8avOuUu22wMIxiFAUGPO3Sc.kihb1gy4.mjs")),
          path: `/thank-you`,
        },
        hxLZfYJsa: {
          elements: { jO_sRGWvK: `works` },
          page: x(() => import("./Mqa1U3sYrt-EjGd4NW5YsM_E5KCSOm2SuzIL70Cnoq8.8uaUqTmf.mjs")),
          path: `/projects`,
        },
        J9I54g36o: {
          collectionId: `ERDJzzQHr`,
          elements: { rd5j5emmy: `works` },
          page: x(() => import("./pZnbxyoHcEvnSRHWoC6E0uJXnyQvIUnGiPKslFZe9FY.CCKhkW7f.mjs")),
          path: `/projects/:XG3otaDlZ`,
        },
        NG0xugzUy: {
          collectionId: `RViPRAe1m`,
          elements: {},
          page: x(() => import("./mVWMH1tmbBOkL9stLPZMmhwOavPiiOpwhoznekSjH1w.DEMN-mD6.mjs")),
          path: `/legal/:lfDOM356e`,
        },
      }),
      (G = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (K = {
        ERDJzzQHr: async () =>
          (await import("./yX6EToWsgEhJNCsQLSC1uwn7CBqEB4VFepKWZ9QCPAw.CtyX0wDm.mjs"))?.utils,
        RViPRAe1m: async () =>
          (await import("./Q2q0RBBV0Rhx2HfsX2CDZDj68fXZ_bZCCWZDEbW1Y6Q.YFS2eHao.mjs"))?.utils,
      }),
      (q = void 0),
      (J = `7ceae7e963ce6f6526d56484e4825c5b7929e175432853f2393b9495b5896a44`),
      (Y = typeof document < `u`),
      (X = Y && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(t.userAgent)),
      (Q = void 0),
      Y)
    ) {
      ((o.__framer_importFromPackage = (e, t) => () =>
        u(O, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (o.__framer_events = o.__framer_events || []),
        ie());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? U(!0, e) : U(!1, e);
    }
  }))();
}
$();
export { z as getLayoutTemplateBreakpoints, V as getPageRoot };
//# sourceMappingURL=script_main.BCHbGQ6b.mjs.map
