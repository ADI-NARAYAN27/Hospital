import {
  v,
  w as y,
  l as C,
  r as o,
  j as e,
  x as w,
  m as l,
  y as i,
} from "./index-CYbVq9Hr.js";
import { c as k } from "./orderService-BpsYE1p0.js";
const q = { fullName: "", phone: "", street: "", city: "", zipCode: "" },
  P = () => {
    const r = v(),
      { isAuthenticated: m } = y(),
      {
        cartItems: n,
        subtotal: x,
        deliveryFee: u,
        total: c,
        clearCart: h,
      } = C(),
      [t, p] = o.useState(q),
      [d, b] = o.useState(!1),
      a = (s) => {
        const { name: j, value: N } = s.target;
        p((g) => ({ ...g, [j]: N }));
      },
      f = async (s) => {
        if ((s.preventDefault(), !n.length)) {
          (i.error("Your cart is empty"), r("/menu"));
          return;
        }
        if (!m) {
          (i.error("Please login before placing an order"), r("/login"));
          return;
        }
        (b(!0),
          await k({ items: n, total: c, address: t }),
          h(),
          i.success("Order placed successfully"),
          r("/orders"));
      };
    return e.jsx("div", {
      className: "container-shell pb-16 pt-10 md:pt-14",
      children: e.jsxs("div", {
        className: "grid gap-8 lg:grid-cols-[1.1fr_0.9fr]",
        children: [
          e.jsxs("section", {
            className:
              "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8",
            children: [
              e.jsx("h1", {
                className: "font-display text-4xl font-semibold text-slate-900",
                children: "Checkout",
              }),
              e.jsx("p", {
                className: "mt-3 text-sm leading-6 text-slate-600",
                children:
                  "Capture delivery details here and connect this form to your backend later.",
              }),
              e.jsxs("form", {
                className: "mt-8 grid gap-5 sm:grid-cols-2",
                onSubmit: f,
                children: [
                  e.jsxs("div", {
                    className: "sm:col-span-2",
                    children: [
                      e.jsx("label", {
                        className:
                          "mb-2 block text-sm font-semibold text-slate-700",
                        children: "Full name",
                      }),
                      e.jsx("input", {
                        required: !0,
                        name: "fullName",
                        value: t.fullName,
                        onChange: a,
                        className: "input-field",
                        placeholder: "Alex Johnson",
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "mb-2 block text-sm font-semibold text-slate-700",
                        children: "Phone",
                      }),
                      e.jsx("input", {
                        required: !0,
                        name: "phone",
                        value: t.phone,
                        onChange: a,
                        className: "input-field",
                        placeholder: "+91 9876543210",
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "mb-2 block text-sm font-semibold text-slate-700",
                        children: "ZIP Code",
                      }),
                      e.jsx("input", {
                        required: !0,
                        name: "zipCode",
                        value: t.zipCode,
                        onChange: a,
                        className: "input-field",
                        placeholder: "560001",
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "sm:col-span-2",
                    children: [
                      e.jsx("label", {
                        className:
                          "mb-2 block text-sm font-semibold text-slate-700",
                        children: "Street",
                      }),
                      e.jsx("input", {
                        required: !0,
                        name: "street",
                        value: t.street,
                        onChange: a,
                        className: "input-field",
                        placeholder: "221 Lakeview Road",
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "sm:col-span-2",
                    children: [
                      e.jsx("label", {
                        className:
                          "mb-2 block text-sm font-semibold text-slate-700",
                        children: "City",
                      }),
                      e.jsx("input", {
                        required: !0,
                        name: "city",
                        value: t.city,
                        onChange: a,
                        className: "input-field",
                        placeholder: "Bengaluru",
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "sm:col-span-2",
                    children: e.jsxs("button", {
                      type: "submit",
                      disabled: d,
                      className:
                        "button-primary w-full justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70",
                      children: [
                        e.jsx(w, {}),
                        d ? "Placing order..." : "Place order",
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
          e.jsxs("aside", {
            className:
              "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card",
            children: [
              e.jsx("h2", {
                className: "font-display text-2xl font-semibold text-slate-900",
                children: "Order summary",
              }),
              e.jsx("div", {
                className: "mt-6 space-y-4",
                children: n.map((s) =>
                  e.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-between gap-3",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("p", {
                              className: "font-semibold text-slate-900",
                              children: s.name,
                            }),
                            e.jsxs("p", {
                              className: "text-sm text-slate-500",
                              children: ["Qty ", s.quantity],
                            }),
                          ],
                        }),
                        e.jsx("p", {
                          className: "font-semibold text-slate-900",
                          children: l(s.quantity * s.price),
                        }),
                      ],
                    },
                    s.id,
                  ),
                ),
              }),
              e.jsxs("div", {
                className:
                  "mt-8 space-y-4 border-t border-dashed border-slate-200 pt-6 text-sm text-slate-600",
                children: [
                  e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [
                      e.jsx("span", { children: "Subtotal" }),
                      e.jsx("span", {
                        className: "font-semibold text-slate-900",
                        children: l(x),
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [
                      e.jsx("span", { children: "Delivery fee" }),
                      e.jsx("span", {
                        className: "font-semibold text-slate-900",
                        children: l(u),
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [
                      e.jsx("span", {
                        className: "text-base font-semibold text-slate-900",
                        children: "Total",
                      }),
                      e.jsx("span", {
                        className: "text-xl font-bold text-brand-600",
                        children: l(c),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  };
export { P as default };
