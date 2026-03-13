import {
  r as d,
  d as c,
  j as e,
  K as n,
  e as o,
  m as i,
  M as x,
  q as m,
  y as h,
} from "./index-CYbVq9Hr.js";
const b = () => {
  const [a, l] = d.useState(""),
    r = c.filter((s) =>
      `${s.name} ${s.category}`.toLowerCase().includes(a.toLowerCase()),
    ),
    t = (s) => h(s);
  return e.jsxs("div", {
    className: "container-shell space-y-8 pb-16 pt-10 md:pt-14",
    children: [
      e.jsxs("div", {
        className:
          "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("h1", {
                className: "font-display text-4xl font-semibold text-slate-900",
                children: "Manage products",
              }),
              e.jsx("p", {
                className: "mt-3 text-sm leading-6 text-slate-600",
                children:
                  "Product operations are mocked here and can later connect to CRUD APIs.",
              }),
            ],
          }),
          e.jsxs("button", {
            type: "button",
            onClick: () => t("Hook this button to your create-product API"),
            className: "button-primary gap-2",
            children: [e.jsx(n, {}), "Add product"],
          }),
        ],
      }),
      e.jsxs("div", {
        className:
          "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card",
        children: [
          e.jsxs("div", {
            className: "relative max-w-md",
            children: [
              e.jsx(o, {
                className:
                  "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400",
              }),
              e.jsx("input", {
                type: "text",
                value: a,
                onChange: (s) => l(s.target.value),
                className: "input-field pl-12",
                placeholder: "Search products",
              }),
            ],
          }),
          e.jsx("div", {
            className: "mt-6 overflow-x-auto",
            children: e.jsxs("table", {
              className: "min-w-full text-left text-sm",
              children: [
                e.jsx("thead", {
                  children: e.jsxs("tr", {
                    className: "border-b border-slate-100 text-slate-500",
                    children: [
                      e.jsx("th", {
                        className: "px-4 py-3 font-semibold",
                        children: "Product",
                      }),
                      e.jsx("th", {
                        className: "px-4 py-3 font-semibold",
                        children: "Category",
                      }),
                      e.jsx("th", {
                        className: "px-4 py-3 font-semibold",
                        children: "Price",
                      }),
                      e.jsx("th", {
                        className: "px-4 py-3 font-semibold",
                        children: "Stock",
                      }),
                      e.jsx("th", {
                        className: "px-4 py-3 font-semibold",
                        children: "Actions",
                      }),
                    ],
                  }),
                }),
                e.jsx("tbody", {
                  children: r.map((s) =>
                    e.jsxs(
                      "tr",
                      {
                        className: "border-b border-slate-50",
                        children: [
                          e.jsx("td", {
                            className: "px-4 py-4",
                            children: e.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                e.jsx("img", {
                                  src: s.image,
                                  alt: s.name,
                                  className:
                                    "h-14 w-14 rounded-2xl object-cover",
                                }),
                                e.jsxs("div", {
                                  children: [
                                    e.jsx("p", {
                                      className: "font-semibold text-slate-900",
                                      children: s.name,
                                    }),
                                    e.jsx("p", {
                                      className: "text-xs text-slate-500",
                                      children: s.id,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          e.jsx("td", {
                            className: "px-4 py-4 text-slate-600",
                            children: s.category,
                          }),
                          e.jsx("td", {
                            className: "px-4 py-4 font-semibold text-slate-900",
                            children: i(s.price),
                          }),
                          e.jsx("td", {
                            className: "px-4 py-4",
                            children: e.jsx("span", {
                              className: `status-badge ${s.stock < 20 ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`,
                              children: s.stock,
                            }),
                          }),
                          e.jsx("td", {
                            className: "px-4 py-4",
                            children: e.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                e.jsx("button", {
                                  type: "button",
                                  onClick: () =>
                                    t(
                                      "Connect edit flow to product update API",
                                    ),
                                  className:
                                    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-brand-200 hover:text-brand-600",
                                  children: e.jsx(x, {}),
                                }),
                                e.jsx("button", {
                                  type: "button",
                                  onClick: () =>
                                    t(
                                      "Connect delete flow to product delete API",
                                    ),
                                  className:
                                    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-100 text-red-500 transition hover:bg-red-50",
                                  children: e.jsx(m, {}),
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      s.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
};
export { b as default };
