import {
  w as o,
  r,
  j as e,
  L as x,
  g as m,
  z as h,
  m as d,
} from "./index-CYbVq9Hr.js";
import { g as p } from "./orderService-BpsYE1p0.js";
const f = () => {
  const { isAuthenticated: a } = o(),
    [i, n] = r.useState([]),
    [c, l] = r.useState(!0);
  return (
    r.useEffect(() => {
      a
        ? (async () => {
            l(!0);
            const t = await p();
            (n(t), l(!1));
          })()
        : l(!1);
    }, [a]),
    a
      ? e.jsxs("div", {
          className: "container-shell pb-16 pt-10 md:pt-14",
          children: [
            e.jsxs("div", {
              className: "mb-8",
              children: [
                e.jsx("h1", {
                  className:
                    "font-display text-4xl font-semibold text-slate-900",
                  children: "Your orders",
                }),
                e.jsx("p", {
                  className: "mt-3 text-sm leading-6 text-slate-600",
                  children:
                    "Track recent purchases and show real order history once your API is connected.",
                }),
              ],
            }),
            c
              ? e.jsx(m, { variant: "list", count: 3 })
              : e.jsx("div", {
                  className: "space-y-5",
                  children: i.map((s) =>
                    e.jsxs(
                      "article",
                      {
                        className:
                          "rounded-[30px] border border-slate-100 bg-white p-6 shadow-card",
                        children: [
                          e.jsxs("div", {
                            className:
                              "flex flex-col gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center md:justify-between",
                            children: [
                              e.jsxs("div", {
                                children: [
                                  e.jsx("p", {
                                    className: "text-sm text-slate-500",
                                    children: "Order ID",
                                  }),
                                  e.jsx("h2", {
                                    className:
                                      "font-display text-2xl font-semibold text-slate-900",
                                    children: s.id,
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "flex flex-wrap items-center gap-3",
                                children: [
                                  e.jsx("span", {
                                    className: h(s.status),
                                    children: s.status,
                                  }),
                                  e.jsx("span", {
                                    className: "text-sm text-slate-500",
                                    children: new Date(
                                      s.createdAt,
                                    ).toLocaleString(),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className:
                              "mt-5 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-start",
                            children: [
                              e.jsx("div", {
                                className: "space-y-3",
                                children: s.items.map((t) =>
                                  e.jsxs(
                                    "div",
                                    {
                                      className:
                                        "flex items-center justify-between text-sm",
                                      children: [
                                        e.jsxs("span", {
                                          className: "text-slate-600",
                                          children: [t.name, " x ", t.quantity],
                                        }),
                                        e.jsx("span", {
                                          className:
                                            "font-semibold text-slate-900",
                                          children: d(t.price * t.quantity),
                                        }),
                                      ],
                                    },
                                    t.id,
                                  ),
                                ),
                              }),
                              e.jsxs("div", {
                                className:
                                  "rounded-3xl bg-slate-50 px-5 py-4 text-right",
                                children: [
                                  e.jsx("p", {
                                    className: "text-sm text-slate-500",
                                    children: "Order total",
                                  }),
                                  e.jsx("p", {
                                    className:
                                      "mt-2 text-2xl font-bold text-brand-600",
                                    children: d(s.total),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      s.id,
                    ),
                  ),
                }),
          ],
        })
      : e.jsx("div", {
          className: "container-shell pb-16 pt-10 md:pt-14",
          children: e.jsxs("div", {
            className:
              "rounded-[34px] border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center",
            children: [
              e.jsx("h1", {
                className: "font-display text-3xl font-semibold text-slate-900",
                children: "Login to view your orders",
              }),
              e.jsx("p", {
                className: "mt-3 text-sm leading-6 text-slate-600",
                children:
                  "Order history is linked to the authenticated user and mock storage.",
              }),
              e.jsx(x, {
                to: "/login",
                className: "button-primary mt-6",
                children: "Go to login",
              }),
            ],
          }),
        })
  );
};
export { f as default };
