import { x as y } from "./chunk-62KC6NON.mjs";
import { Yl as P } from "./chunk-YPLCBH6W.mjs";
import { s as f } from "./chunk-CFYOQSK2.mjs";
import { Ro as d } from "./chunk-63TYOQFB.mjs";
import { a as C } from "./chunk-MGKVCMLP.mjs";
import { a as g } from "./chunk-IHYSCPNE.mjs";
import { b as c } from "./chunk-ZZTAPESR.mjs";
import { a as u } from "./chunk-K6OVAZNO.mjs";
import { b as l } from "./chunk-ARJ7WQTJ.mjs";
import { j as m } from "./chunk-K6IAUEDL.mjs";
var h = m("pollProject");
async function T(n, e) {
  let { intervalMillis: t, attempts: o, stopCondition: r } = e;
  try {
    for (let i = 0; i < o; i++) {
      let a = await C.get(`/web/projects/${n}`, { includeAiCreditLimit: "true" });
      if (r(a)) return { status: 0, project: a };
      i < o - 1 && (await u(t));
    }
    return { status: 1, message: `Polling exceeded ${o} attempts` };
  } catch (i) {
    return (h.reportError(i), { status: 2, error: i });
  }
}
function v(n, e) {
  let t = c(n);
  return t.length ? g(t, e, { withDash: !0 }) : "";
}
function q(n, e, t, o) {
  for (let r of n.variables) {
    if (r.type === "divider" || !d(r)) continue;
    let i = o?.get(r.id) ?? e.getControlProp(r.id);
    if ((!i || !l(i.value) || !i.value.length) && r.associatedStringVariable) {
      let s = o?.get(r.associatedStringVariable) ?? e.getControlProp(r.associatedStringVariable);
      if (s && l(s.value)) {
        let p = v(s.value, (b) => P(t.get(r.id), b, e.id));
        if (p.length)
          return (
            e.setControlProp(r.id, { type: "string", value: p }),
            { changedControlProp: r.id }
          );
      }
    }
  }
  return !1;
}
function G({ variables: n, collectionItem: e }) {
  if (!e.hasData()) return !1;
  for (let t of n) {
    if (t.type === "divider") continue;
    let o = e.getControlProp(t.id);
    if (!(!o || !f(o.value)) && !D(e, o, t)) return !0;
  }
  return !1;
}
function D(n, e, t) {
  if (t.type !== "date" || e.type !== "date" || !l(e.value) || !n.createdAt) return !1;
  let o = new Date(n.createdAt);
  return Number.isNaN(o.getTime()) ? !1 : e.value === y(o, t.options?.displayTime);
}
export { T as a, G as b, v as c, q as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-45PTVXOT.mjs.map
