import { j as s, A as l, z as d, m as t } from "./index-CYbVq9Hr.js";
const n = () =>
  s.jsxs("div", {
    className: "container-shell space-y-8 pb-16 pt-10 md:pt-14",
    children: [
      s.jsxs("div", {
        children: [
          s.jsx("h1", {
            className: "font-display text-4xl font-semibold text-slate-900",
            children: "Manage orders",
          }),
          s.jsx("p", {
            className: "mt-3 text-sm leading-6 text-slate-600",
            children:
              "Order management table ready for real admin endpoints and status updates.",
          }),
        ],
      }),
      s.jsx("div", {
        className:
          "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card",
        children: s.jsx("div", {
          className: "space-y-5",
          children: l.map((e) =>
            s.jsxs(
              "div",
              {
                className:
                  "rounded-[28px] border border-slate-100 bg-slate-50 p-5",
                children: [
                  s.jsxs("div", {
                    className:
                      "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
                    children: [
                      s.jsxs("div", {
                        children: [
                          s.jsx("p", {
                            className: "text-sm text-slate-500",
                            children: "Order ID",
                          }),
                          s.jsx("h2", {
                            className:
                              "font-display text-2xl font-semibold text-slate-900",
                            children: e.id,
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "flex flex-wrap items-center gap-3",
                        children: [
                          s.jsx("span", {
                            className: d(e.status),
                            children: e.status,
                          }),
                          s.jsx("p", {
                            className: "text-sm text-slate-500",
                            children: e.address.fullName,
                          }),
                          s.jsx("p", {
                            className: "text-sm font-semibold text-brand-600",
                            children: t(e.total),
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "mt-5 grid gap-3 md:grid-cols-2",
                    children: e.items.map((a) =>
                      s.jsxs(
                        "div",
                        {
                          className:
                            "flex items-center justify-between rounded-2xl bg-white px-4 py-3",
                          children: [
                            s.jsxs("span", {
                              className: "text-sm text-slate-600",
                              children: [a.name, " x ", a.quantity],
                            }),
                            s.jsx("span", {
                              className: "text-sm font-semibold text-slate-900",
                              children: t(a.price * a.quantity),
                            }),
                          ],
                        },
                        a.id,
                      ),
                    ),
                  }),
                ],
              },
              e.id,
            ),
          ),
        }),
      }),
    ],
  });
export { n as default };
