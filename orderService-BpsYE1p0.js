import { p as s, S as o, A as a } from "./index-CYbVq9Hr.js";
const n = (r = 450) => new Promise((t) => setTimeout(t, r)),
  c = () => {
    const r = localStorage.getItem(o.orders);
    return r ? JSON.parse(r) : a;
  },
  g = async (r) => {
    try {
      const { data: t } = await s.post("/orders", r);
      return (t == null ? void 0 : t.order) ?? t;
    } catch {
      await n();
      const e = {
          id: `ORD-${Date.now().toString().slice(-5)}`,
          createdAt: new Date().toISOString(),
          status: "Preparing",
          ...r,
        },
        d = [e, ...c()];
      return (localStorage.setItem(o.orders, JSON.stringify(d)), e);
    }
  },
  O = async () => {
    try {
      const { data: r } = await s.get("/orders");
      return (r == null ? void 0 : r.orders) ?? r ?? a;
    } catch {
      return (await n(300), c());
    }
  };
export { g as c, O as g };
