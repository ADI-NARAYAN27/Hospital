import {
  d as a,
  j as e,
  L as l,
  F as i,
  a as d,
  b as r,
  c as n,
  C as c,
} from "./index-CYbVq9Hr.js";
import { P as o } from "./ProductCard-fZLsuaC9.js";
const h = () => {
  const t = a.filter((s) => s.featured).slice(0, 4);
  return e.jsxs("div", {
    className: "space-y-20 pb-10 pt-10 md:pt-14",
    children: [
      e.jsx("section", {
        className: "container-shell",
        children: e.jsxs("div", {
          className:
            "relative overflow-hidden rounded-[36px] bg-hero-pattern bg-white px-6 py-12 shadow-soft md:px-10 lg:px-14 lg:py-16",
          children: [
            e.jsx("div", {
              className:
                "absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.16),_transparent_58%)] lg:block",
            }),
            e.jsxs("div", {
              className:
                "relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("span", {
                      className:
                        "inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700",
                      children: "Fresh retail ordering experience",
                    }),
                    e.jsx("h1", {
                      className:
                        "mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight text-slate-900 md:text-5xl lg:text-6xl",
                      children:
                        "Order your favorite pizza, drinks, and breads in one clean flow.",
                    }),
                    e.jsx("p", {
                      className:
                        "mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg",
                      children:
                        "A modern storefront built for speed, simple checkout, and easy backend integration when your API is ready.",
                    }),
                    e.jsxs("div", {
                      className: "mt-8 flex flex-col gap-4 sm:flex-row",
                      children: [
                        e.jsxs(l, {
                          to: "/menu",
                          className: "button-primary gap-2",
                          children: ["Explore Menu", e.jsx(i, {})],
                        }),
                        e.jsx(l, {
                          to: "/admin",
                          className: "button-secondary gap-2",
                          children: "View Admin Dashboard",
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: "mt-10 grid gap-4 sm:grid-cols-3",
                      children: [
                        {
                          icon: d,
                          label: "Fast Delivery",
                          text: "Orders dispatched in under 30 minutes",
                        },
                        {
                          icon: r,
                          label: "Secure Checkout",
                          text: "Ready for JWT-based backend auth",
                        },
                        {
                          icon: n,
                          label: "Live Ready",
                          text: "Mock data now, API integration later",
                        },
                      ].map((s) =>
                        e.jsxs(
                          "div",
                          {
                            className:
                              "rounded-3xl border border-white/60 bg-white/80 p-4",
                            children: [
                              e.jsx(s.icon, {
                                className: "text-xl text-brand-500",
                              }),
                              e.jsx("h3", {
                                className: "mt-3 font-semibold text-slate-900",
                                children: s.label,
                              }),
                              e.jsx("p", {
                                className:
                                  "mt-2 text-sm leading-6 text-slate-600",
                                children: s.text,
                              }),
                            ],
                          },
                          s.label,
                        ),
                      ),
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "relative",
                  children: [
                    e.jsx("div", {
                      className:
                        "absolute -left-6 top-6 hidden h-32 w-32 rounded-full bg-accent-100 blur-3xl md:block",
                    }),
                    e.jsx("div", {
                      className:
                        "absolute -right-2 bottom-0 hidden h-32 w-32 rounded-full bg-brand-100 blur-3xl md:block",
                    }),
                    e.jsx("div", {
                      className: "relative grid gap-4 sm:grid-cols-2",
                      children: a
                        .slice(0, 4)
                        .map((s) =>
                          e.jsxs(
                            "div",
                            {
                              className:
                                "rounded-[28px] border border-white/80 bg-white p-4 shadow-card",
                              children: [
                                e.jsx("img", {
                                  src: s.image,
                                  alt: s.name,
                                  className:
                                    "h-40 w-full rounded-3xl object-cover",
                                }),
                                e.jsxs("div", {
                                  className: "mt-4",
                                  children: [
                                    e.jsx("p", {
                                      className:
                                        "text-xs font-semibold uppercase tracking-[0.25em] text-slate-400",
                                      children: s.category,
                                    }),
                                    e.jsx("h3", {
                                      className:
                                        "mt-2 font-display text-xl font-semibold text-slate-900",
                                      children: s.name,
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
                }),
              ],
            }),
          ],
        }),
      }),
      e.jsxs("section", {
        className: "container-shell",
        children: [
          e.jsxs("div", {
            className:
              "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("h2", {
                    className: "section-title",
                    children: "Shop by category",
                  }),
                  e.jsx("p", {
                    className: "section-subtitle",
                    children:
                      "Curated categories help customers jump straight into the products they want.",
                  }),
                ],
              }),
              e.jsx(l, {
                to: "/menu",
                className: "text-sm font-semibold text-brand-600",
                children: "Browse full menu",
              }),
            ],
          }),
          e.jsx("div", {
            className: "mt-10 grid gap-6 lg:grid-cols-3",
            children: c.map((s) =>
              e.jsx(
                l,
                {
                  to: `/menu?category=${encodeURIComponent(s.title)}`,
                  className: `group relative overflow-hidden rounded-[30px] bg-gradient-to-br ${s.accent} p-6 shadow-card transition duration-300 hover:-translate-y-1`,
                  children: e.jsxs("div", {
                    className:
                      "relative flex h-full flex-col justify-between gap-6",
                    children: [
                      e.jsxs("div", {
                        children: [
                          e.jsx("h3", {
                            className:
                              "font-display text-3xl font-semibold text-slate-900",
                            children: s.title,
                          }),
                          e.jsx("p", {
                            className:
                              "mt-3 max-w-sm text-sm leading-6 text-slate-600",
                            children: s.description,
                          }),
                        ],
                      }),
                      e.jsx("img", {
                        src: s.image,
                        alt: s.title,
                        className:
                          "h-52 w-full rounded-[26px] object-cover transition duration-500 group-hover:scale-[1.02]",
                      }),
                    ],
                  }),
                },
                s.title,
              ),
            ),
          }),
        ],
      }),
      e.jsxs("section", {
        className: "container-shell",
        children: [
          e.jsxs("div", {
            className:
              "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("h2", {
                    className: "section-title",
                    children: "Featured products",
                  }),
                  e.jsx("p", {
                    className: "section-subtitle",
                    children:
                      "Popular picks that keep conversions high and the storefront visually engaging.",
                  }),
                ],
              }),
              e.jsx(l, {
                to: "/menu",
                className: "button-secondary",
                children: "See all products",
              }),
            ],
          }),
          e.jsx("div", {
            className: "mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4",
            children: t.map((s) => e.jsx(o, { product: s }, s.id)),
          }),
        ],
      }),
    ],
  });
};
export { h as default };
