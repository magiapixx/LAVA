import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { B as t, W as n, x as r } from "./framer.VMGgtUFg.mjs";
import { n as i, t as a } from "./siteMetadata.BESVj7qQ.mjs";
import { i as o, t as s } from "./RViPRAe1m.CyaRWavb.mjs";
function c(e, t) {
  let n = e?.C5lUBSyIo;
  return {
    breakpoints: [
      { hash: `mis8iu`, mediaQuery: `(min-width: 1200px)` },
      { hash: `1y8vb39`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `1v6s6py`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: i(e, t).description,
    elements: {},
    robots: `max-image-preview:large`,
    serializationId: `framer-1Pmml`,
    title: `${n === void 0 ? `{{C5lUBSyIo}}` : d(n)} - LAVA — Portfolio & Agency Template`,
    viewport: `width=device-width`,
  };
}
async function l(e, n) {
  let i = new r(),
    a = {
      from: { alias: `NG0xugzUy`, data: s, type: `Collection` },
      select: [{ collection: `NG0xugzUy`, name: `C5lUBSyIo`, type: `Identifier` }],
      where: t(e, `NG0xugzUy`),
    },
    o = await i.query(a, n);
  if (o.length === 0) throw Error(`No data matches pathVariables`);
  let l = o[0];
  return c(l, n);
}
async function u(e, t) {
  let n = new r(),
    i = {
      from: { alias: `NG0xugzUy`, data: s, type: `Collection` },
      select: [{ collection: `NG0xugzUy`, name: `C5lUBSyIo`, type: `Identifier` }],
    };
  for (let t of e) i.select.push({ collection: `NG0xugzUy`, name: t, type: `Identifier` });
  return (await n.query(i, t)).map((n) => ({
    metadata: c(n, t),
    pathVariables: Object.fromEntries(e.map((e) => [e, n[e]])),
  }));
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      o(),
      a(),
      (d = (e) => (typeof e == `string` ? e : String(e))),
      (f = 1),
      (p = {
        exports: {
          fetchMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          fetchAllMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { c as a, m as i, u as n, f as o, l as r, p as t };
//# sourceMappingURL=NG0xugzUy.gh23XjXY.mjs.map
