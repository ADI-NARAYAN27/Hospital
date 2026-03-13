import {
  k as h,
  l as g,
  r as a,
  j as e,
  g as j,
  L as n,
  m as b,
  n as f,
  c as N,
  o as v,
} from "./index-CYbVq9Hr.js";
import { P as y } from "./ProductCard-fZLsuaC9.js";
import { a as P, g as w } from "./productService-BvnjmKfn.js";
const L = () => {
  const { id: l } = h(),
    { addItem: o } = g(),
    [s, m] = a.useState(null),
    [d, x] = a.useState([]),
    [p, c] = a.useState(!0);
  return (
    a.useEffect(() => {
      (async () => {
        c(!0);
        const [t, u] = await Promise.all([P(l), w()]);
        (m(t),
          x(
            u.filter(
              (i) =>
                i.category === (t == null ? void 0 : t.category) && i.id !== l,
            ),
          ),
          c(!1));
      })();
    }, [l]),
    p
      ? e.jsx("div", {
          className: "container-shell pb-16 pt-10 md:pt-14",
          children: e.jsx(j, {}),
        })
      : s
        ? e.jsxs("div", {
            className: "container-shell space-y-16 pb-16 pt-10 md:pt-14",
            children: [
              e.jsxs("section", {
                className: "grid gap-8 lg:grid-cols-[1.05fr_0.95fr]",
                children: [
                  e.jsx("div", {
                    className:
                      "overflow-hidden rounded-[34px] border border-slate-100 bg-white shadow-card",
                    children: e.jsx("img", {
                      src: s.image,
                      alt: s.name,
                      className: "h-full w-full object-cover",
                    }),
                  }),
                  e.jsxs("div", {
                    className:
                      "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8",
                    children: [
                      e.jsx("span", {
                        className:
                          "inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700",
                        children: s.category,
                      }),
                      e.jsx("h1", {
                        className:
                          "mt-5 font-display text-4xl font-semibold text-slate-900",
                        children: s.name,
                      }),
                      e.jsx("p", {
                        className: "mt-5 text-base leading-7 text-slate-600",
                        children: s.description,
                      }),
                      e.jsxs("div", {
                        className: "mt-8 grid gap-4 sm:grid-cols-3",
                        children: [
                          e.jsxs("div", {
                            className: "rounded-3xl bg-slate-50 p-4",
                            children: [
                              e.jsx("p", {
                                className: "text-sm text-slate-500",
                                children: "Price",
                              }),
                              e.jsx("p", {
                                className:
                                  "mt-2 text-2xl font-bold text-brand-600",
                                children: b(s.price),
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "rounded-3xl bg-slate-50 p-4",
                            children: [
                              e.jsx("p", {
                                className: "text-sm text-slate-500",
                                children: "Rating",
                              }),
                              e.jsxs("p", {
                                className:
                                  "mt-2 inline-flex items-center gap-2 text-lg font-semibold text-slate-900",
                                children: [
                                  e.jsx(f, { className: "text-amber-500" }),
                                  s.rating,
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "rounded-3xl bg-slate-50 p-4",
                            children: [
                              e.jsx("p", {
                                className: "text-sm text-slate-500",
                                children: "Prep time",
                              }),
                              e.jsxs("p", {
                                className:
                                  "mt-2 inline-flex items-center gap-2 text-lg font-semibold text-slate-900",
                                children: [
                                  e.jsx(N, { className: "text-accent-500" }),
                                  s.prepTime,
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "mt-8 flex flex-col gap-4 sm:flex-row",
                        children: [
                          e.jsxs("button", {
                            type: "button",
                            onClick: () => o(s),
                            className: "button-primary gap-2",
                            children: [e.jsx(v, {}), "Add to cart"],
                          }),
                          e.jsx(n, {
                            to: "/cart",
                            className: "button-secondary",
                            children: "View cart",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              d.length > 0 &&
                e.jsxs("section", {
                  children: [
                    e.jsx("h2", {
                      className: "section-title",
                      children: "You might also like",
                    }),
                    e.jsx("div", {
                      className:
                        "mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3",
                      children: d
                        .slice(0, 3)
                        .map((r) => e.jsx(y, { product: r }, r.id)),
                    }),
                  ],
                }),
            ],
          })
        : e.jsx("div", {
            className: "container-shell pb-16 pt-10 md:pt-14",
            children: e.jsxs("div", {
              className:
                "rounded-[30px] border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center",
              children: [
                e.jsx("h1", {
                  className:
                    "font-display text-3xl font-semibold text-slate-900",
                  children: "Product not found",
                }),
                e.jsx("p", {
                  className: "mt-3 text-sm text-slate-600",
                  children:
                    "The product may have been removed or is unavailable.",
                }),
                e.jsx(n, {
                  to: "/menu",
                  className: "button-primary mt-6",
                  children: "Back to menu",
                }),
              ],
            }),
          })
  );
};
export { L as default };
