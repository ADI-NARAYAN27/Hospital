import { p as s, d as o } from "./index-CYbVq9Hr.js";
const c = (t = 450) => new Promise((r) => setTimeout(r, t)),
  n = async () => {
    try {
      const { data: t } = await s.get("/products");
      return (t == null ? void 0 : t.products) ?? t ?? o;
    } catch {
      return (await c(), o);
    }
  },
  u = async (t) => {
    try {
      const { data: r } = await s.get(`/products/${t}`);
      return (r == null ? void 0 : r.product) ?? r;
    } catch {
      return (await c(300), o.find((e) => e.id === t) ?? null);
    }
  };
export { u as a, n as g };
