import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { B as t, W as n, x as r } from "./framer.VMGgtUFg.mjs";
import { i, t as a } from "./ERDJzzQHr.CYMHfxJb.mjs";
function o(e, t) {
  let n = e?.dAZk2Jaon;
  return {
    breakpoints: [
      { hash: `1mrlzcy`, mediaQuery: `(min-width: 1200px)` },
      { hash: `g8nwab`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `76gz5l`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description:
      n?.trim() === `Voltara`
        ? `Discover LAVA Hardwood Lump Charcoal, a natural hardwood fuel for grilling, barbecue, and open-flame cooking.`
        : n?.trim() === `Ogatan`
        ? `Discover LAVA Ogatan charcoal briquettes, made from compressed sawdust charcoal for consistent shape and steady heat. Ideal for yakitori, yakiniku, and everyday grilling.`
        : n?.trim() === `Binchotan`
          ? `Discover LAVA Binchotan charcoal: dense hardwood fuel valued for steady heat and long-lasting embers. Explore how it suits yakitori, yakiniku, and other charcoal-grilled dishes.`
          : `Project Details is a dedicated space to showcase the story behind our work. With a clean and immersive layout, it highlights the challenges, solutions, and results of each project.`,
    elements: { rd5j5emmy: `works` },
    framerSearch: { index: !0 },
    robots: `max-image-preview:large`,
    serializationId: `framer-enYfL`,
    title: `${n === void 0 ? `{{dAZk2Jaon}}` : n?.trim() === `Voltara` ? `Hardwood Lump Charcoal` : l(n).trim()} - LAVA Charcoal`,
    viewport: `width=device-width`,
  };
}
async function s(e, n) {
  let i = new r(),
    s = {
      from: { alias: `J9I54g36o`, data: a, type: `Collection` },
      select: [{ collection: `J9I54g36o`, name: `dAZk2Jaon`, type: `Identifier` }],
      where: t(e, `J9I54g36o`),
    },
    c = await i.query(s, n);
  if (c.length === 0) throw Error(`No data matches pathVariables`);
  let l = c[0];
  return o(l, n);
}
async function c(e, t) {
  let n = new r(),
    i = {
      from: { alias: `J9I54g36o`, data: a, type: `Collection` },
      select: [{ collection: `J9I54g36o`, name: `dAZk2Jaon`, type: `Identifier` }],
    };
  for (let t of e) i.select.push({ collection: `J9I54g36o`, name: t, type: `Identifier` });
  return (await n.query(i, t)).map((n) => ({
    metadata: o(n, t),
    pathVariables: Object.fromEntries(e.map((e) => [e, n[e]])),
  }));
}
var l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      i(),
      (l = (e) => (typeof e == `string` ? e : String(e))),
      (u = 1),
      (d = {
        exports: {
          fetchMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          fetchAllMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { o as a, f as i, c as n, u as o, s as r, d as t };
//# sourceMappingURL=J9I54g36o.MF0hkrpN.mjs.map
