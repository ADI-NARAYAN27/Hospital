import {
  u as v,
  r as a,
  P as i,
  j as t,
  e as C,
  f as P,
  g as S,
  h as E,
  i as L,
} from "./index-CYbVq9Hr.js";
import { P as A } from "./ProductCard-fZLsuaC9.js";
import { g as k } from "./productService-BvnjmKfn.js";
const F = () => {
  const [n, m] = v(),
    [g, j] = a.useState([]),
    [h, u] = a.useState(!0),
    [p, y] = a.useState(""),
    [l, x] = a.useState(n.get("category") || "All"),
    [o, r] = a.useState(1),
    b = a.useDeferredValue(p);
  (a.useEffect(() => {
    (async () => {
      u(!0);
      const s = await k();
      (j(s), u(!1));
    })();
  }, []),
    a.useEffect(() => {
      const e = n.get("category");
      (e && e !== l && (x(e), r(1)), !e && l !== "All" && (x("All"), r(1)));
    }, [n, l]));
  const d = g.filter((e) => {
      const s = l === "All" || e.category === l,
        N =
          e.name.toLowerCase().includes(b.toLowerCase()) ||
          e.description.toLowerCase().includes(b.toLowerCase());
      return s && N;
    }),
    c = Math.max(1, Math.ceil(d.length / i)),
    f = d.slice((o - 1) * i, o * i),
    w = (e) => {
      if ((x(e), r(1), e === "All")) {
        const s = new URLSearchParams(n);
        (s.delete("category"), m(s));
        return;
      }
      m({ category: e });
    };
  return t.jsxs("div", {
    className: "container-shell pb-16 pt-10 md:pt-14",
    children: [
      t.jsxs("div", {
        className:
          "rounded-[32px] bg-gradient-to-br from-brand-50 via-white to-green-50 p-6 shadow-soft md:p-8",
        children: [
          t.jsx("h1", {
            className:
              "font-display text-4xl font-semibold text-slate-900 md:text-5xl",
            children: "Explore the menu",
          }),
          t.jsx("p", {
            className: "mt-4 max-w-2xl text-base leading-7 text-slate-600",
            children:
              "Browse every product, search instantly, and filter categories without needing a backend.",
          }),
          t.jsxs("div", {
            className: "mt-8 flex flex-col gap-4 lg:flex-row",
            children: [
              t.jsxs("div", {
                className: "relative flex-1",
                children: [
                  t.jsx(C, {
                    className:
                      "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400",
                  }),
                  t.jsx("input", {
                    type: "text",
                    value: p,
                    onChange: (e) => {
                      (y(e.target.value), r(1));
                    },
                    placeholder: "Search pizza, drinks, breads...",
                    className: "input-field pl-12",
                  }),
                ],
              }),
              t.jsx("div", {
                className: "flex flex-wrap gap-3",
                children: P.map((e) =>
                  t.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => w(e),
                      className: `rounded-full px-5 py-3 text-sm font-semibold transition ${l === e ? "bg-brand-500 text-white shadow-soft" : "border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-600"}`,
                      children: e,
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      t.jsxs("div", {
        className: "mt-10 flex items-center justify-between",
        children: [
          t.jsxs("p", {
            className: "text-sm text-slate-500",
            children: [
              "Showing ",
              t.jsx("span", {
                className: "font-semibold text-slate-900",
                children: d.length,
              }),
              " ",
              "products",
            ],
          }),
          t.jsxs("p", {
            className: "text-sm text-slate-500",
            children: ["Page ", o, " of ", c],
          }),
        ],
      }),
      t.jsx("div", {
        className: "mt-8",
        children: h
          ? t.jsx(S, { variant: "cards" })
          : f.length
            ? t.jsx("div", {
                className: "grid gap-6 sm:grid-cols-2 xl:grid-cols-3",
                children: f.map((e) => t.jsx(A, { product: e }, e.id)),
              })
            : t.jsxs("div", {
                className:
                  "rounded-[30px] border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center",
                children: [
                  t.jsx("h2", {
                    className:
                      "font-display text-2xl font-semibold text-slate-900",
                    children: "No products matched your search",
                  }),
                  t.jsx("p", {
                    className: "mt-3 text-sm text-slate-600",
                    children: "Try another category or remove a few filters.",
                  }),
                ],
              }),
      }),
      !h &&
        d.length > i &&
        t.jsxs("div", {
          className: "mt-10 flex flex-wrap items-center justify-center gap-3",
          children: [
            t.jsxs("button", {
              type: "button",
              onClick: () => r((e) => Math.max(1, e - 1)),
              disabled: o === 1,
              className:
                "button-secondary gap-2 disabled:cursor-not-allowed disabled:opacity-50",
              children: [t.jsx(E, {}), "Previous"],
            }),
            Array.from({ length: c }).map((e, s) =>
              t.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => r(s + 1),
                  className: `h-11 w-11 rounded-full text-sm font-semibold transition ${o === s + 1 ? "bg-brand-500 text-white shadow-soft" : "border border-slate-200 text-slate-600 hover:border-brand-200 hover:text-brand-600"}`,
                  children: s + 1,
                },
                s,
              ),
            ),
            t.jsxs("button", {
              type: "button",
              onClick: () => r((e) => Math.min(c, e + 1)),
              disabled: o === c,
              className:
                "button-secondary gap-2 disabled:cursor-not-allowed disabled:opacity-50",
              children: ["Next", t.jsx(L, {})],
            }),
          ],
        }),
    ],
  });
};
export { F as default };
