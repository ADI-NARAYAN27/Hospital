import {
  l as i,
  j as e,
  m as t,
  q as x,
  s as m,
  t as h,
  g as u,
  o as p,
  L as r,
  F as d,
} from "./index-CYbVq9Hr.js";
const j = ({ item: s }) => {
    const { updateQuantity: a, removeItem: l } = i();
    return e.jsxs("div", {
      className:
        "flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-card sm:flex-row sm:items-center",
      children: [
        e.jsx("img", {
          src: s.image,
          alt: s.name,
          className: "h-28 w-full rounded-2xl object-cover sm:w-28",
        }),
        e.jsxs("div", {
          className: "flex-1",
          children: [
            e.jsxs("div", {
              className: "flex flex-wrap items-start justify-between gap-3",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("h3", {
                      className:
                        "font-display text-xl font-semibold text-slate-900",
                      children: s.name,
                    }),
                    e.jsx("p", {
                      className: "mt-1 text-sm text-slate-500",
                      children: s.category,
                    }),
                    e.jsx("p", {
                      className: "mt-3 text-lg font-bold text-brand-600",
                      children: t(s.price),
                    }),
                  ],
                }),
                e.jsxs("button", {
                  type: "button",
                  onClick: () => l(s.id),
                  className:
                    "inline-flex items-center gap-2 rounded-full border border-red-100 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50",
                  children: [e.jsx(x, {}), "Remove"],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "mt-4 flex items-center justify-between gap-4",
              children: [
                e.jsxs("div", {
                  className:
                    "inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-1",
                  children: [
                    e.jsx("button", {
                      type: "button",
                      onClick: () => a(s.id, s.quantity - 1),
                      className:
                        "rounded-full p-2 text-slate-700 transition hover:bg-white",
                      children: e.jsx(m, {}),
                    }),
                    e.jsx("span", {
                      className:
                        "min-w-12 text-center text-sm font-semibold text-slate-900",
                      children: s.quantity,
                    }),
                    e.jsx("button", {
                      type: "button",
                      onClick: () => a(s.id, s.quantity + 1),
                      className:
                        "rounded-full p-2 text-slate-700 transition hover:bg-white",
                      children: e.jsx(h, {}),
                    }),
                  ],
                }),
                e.jsx("p", {
                  className: "text-base font-semibold text-slate-900",
                  children: t(s.price * s.quantity),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  f = () => {
    const {
      cartItems: s,
      loading: a,
      subtotal: l,
      deliveryFee: c,
      total: o,
    } = i();
    return a
      ? e.jsx("div", {
          className: "container-shell pb-16 pt-10 md:pt-14",
          children: e.jsx(u, { variant: "list", count: 3 }),
        })
      : s.length
        ? e.jsx("div", {
            className: "container-shell pb-16 pt-10 md:pt-14",
            children: e.jsxs("div", {
              className: "grid gap-8 lg:grid-cols-[1.2fr_0.8fr]",
              children: [
                e.jsxs("section", {
                  children: [
                    e.jsxs("div", {
                      className: "mb-6",
                      children: [
                        e.jsx("h1", {
                          className:
                            "font-display text-4xl font-semibold text-slate-900",
                          children: "Your cart",
                        }),
                        e.jsx("p", {
                          className: "mt-3 text-sm leading-6 text-slate-600",
                          children:
                            "Review your order, adjust quantities, and continue to a clean checkout flow.",
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: "space-y-4",
                      children: s.map((n) => e.jsx(j, { item: n }, n.id)),
                    }),
                  ],
                }),
                e.jsxs("aside", {
                  className:
                    "h-fit rounded-[34px] border border-slate-100 bg-white p-6 shadow-card",
                  children: [
                    e.jsx("h2", {
                      className:
                        "font-display text-2xl font-semibold text-slate-900",
                      children: "Order summary",
                    }),
                    e.jsxs("div", {
                      className: "mt-6 space-y-4 text-sm text-slate-600",
                      children: [
                        e.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            e.jsx("span", { children: "Subtotal" }),
                            e.jsx("span", {
                              className: "font-semibold text-slate-900",
                              children: t(l),
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            e.jsx("span", { children: "Delivery fee" }),
                            e.jsx("span", {
                              className: "font-semibold text-slate-900",
                              children: t(c),
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "flex items-center justify-between border-t border-dashed border-slate-200 pt-4",
                          children: [
                            e.jsx("span", {
                              className:
                                "text-base font-semibold text-slate-900",
                              children: "Total",
                            }),
                            e.jsx("span", {
                              className: "text-xl font-bold text-brand-600",
                              children: t(o),
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs(r, {
                      to: "/checkout",
                      className:
                        "button-primary mt-8 w-full justify-center gap-2",
                      children: ["Proceed to checkout", e.jsx(d, {})],
                    }),
                    e.jsx(r, {
                      to: "/menu",
                      className: "button-secondary mt-3 w-full justify-center",
                      children: "Continue shopping",
                    }),
                  ],
                }),
              ],
            }),
          })
        : e.jsx("div", {
            className: "container-shell pb-16 pt-10 md:pt-14",
            children: e.jsxs("div", {
              className:
                "rounded-[34px] border border-dashed border-slate-200 bg-gradient-to-br from-slate-50 via-white to-brand-50 px-6 py-16 text-center shadow-soft",
              children: [
                e.jsx("div", {
                  className:
                    "mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl text-brand-500 shadow-card",
                  children: e.jsx(p, {}),
                }),
                e.jsx("h1", {
                  className:
                    "mt-6 font-display text-3xl font-semibold text-slate-900",
                  children: "Your cart is empty",
                }),
                e.jsx("p", {
                  className: "mt-3 text-sm leading-6 text-slate-600",
                  children:
                    "Add a few products to see totals, delivery estimates, and checkout details here.",
                }),
                e.jsxs(r, {
                  to: "/menu",
                  className: "button-primary mt-8 gap-2",
                  children: ["Browse products", e.jsx(d, {})],
                }),
              ],
            }),
          });
  };
export { f as default };
