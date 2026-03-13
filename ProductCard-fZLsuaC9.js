import {
  l as n,
  j as e,
  L as t,
  n as i,
  m as l,
  o as r,
} from "./index-CYbVq9Hr.js";
const d = ({ product: s }) => {
  const { addItem: a } = n();
  return e.jsxs("div", {
    className:
      "group overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft",
    children: [
      e.jsx(t, {
        to: `/product/${s.id}`,
        className: "block overflow-hidden",
        children: e.jsx("img", {
          src: s.image,
          alt: s.name,
          className:
            "h-56 w-full object-cover transition duration-500 group-hover:scale-105",
        }),
      }),
      e.jsxs("div", {
        className: "space-y-4 p-5",
        children: [
          e.jsxs("div", {
            className: "flex items-center justify-between",
            children: [
              e.jsx("span", {
                className:
                  "rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700",
                children: s.category,
              }),
              e.jsxs("span", {
                className:
                  "flex items-center gap-1 text-sm font-semibold text-amber-500",
                children: [e.jsx(i, {}), s.rating],
              }),
            ],
          }),
          e.jsxs("div", {
            children: [
              e.jsx(t, {
                to: `/product/${s.id}`,
                className:
                  "font-display text-xl font-semibold text-slate-900 transition hover:text-brand-600",
                children: s.name,
              }),
              e.jsx("p", {
                className: "mt-2 line-clamp-2 text-sm leading-6 text-slate-600",
                children: s.description,
              }),
            ],
          }),
          e.jsxs("div", {
            className: "flex items-center justify-between",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("p", {
                    className: "text-sm text-slate-500",
                    children: "Starting from",
                  }),
                  e.jsx("p", {
                    className: "text-xl font-bold text-slate-900",
                    children: l(s.price),
                  }),
                ],
              }),
              e.jsxs("button", {
                type: "button",
                onClick: () => a(s),
                className:
                  "inline-flex items-center gap-2 rounded-full bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-600",
                children: [e.jsx(r, {}), "Add"],
              }),
            ],
          }),
        ],
      }),
    ],
  });
};
export { d as P };
