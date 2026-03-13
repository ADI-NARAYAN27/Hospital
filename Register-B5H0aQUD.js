import {
  v as m,
  w as u,
  r as i,
  j as e,
  F as x,
  L as p,
} from "./index-CYbVq9Hr.js";
const b = () => {
  const n = m(),
    { register: o } = u(),
    [a, l] = i.useState({ name: "", email: "", password: "" }),
    [r, d] = i.useState(!1),
    c = async (t) => {
      (t.preventDefault(), d(!0), await o(a), n("/"));
    };
  return e.jsx("div", {
    className: "container-shell pb-16 pt-10 md:pt-14",
    children: e.jsxs("div", {
      className:
        "grid gap-8 overflow-hidden rounded-[34px] bg-white shadow-soft lg:grid-cols-2",
      children: [
        e.jsxs("div", {
          className:
            "bg-gradient-to-br from-green-500 via-brand-500 to-brand-700 p-8 text-white md:p-10",
          children: [
            e.jsx("span", {
              className:
                "inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold",
              children: "Start ordering in minutes",
            }),
            e.jsx("h1", {
              className: "mt-6 font-display text-4xl font-semibold",
              children: "Create your BlueBasket account",
            }),
            e.jsx("p", {
              className: "mt-4 max-w-md text-sm leading-7 text-white/80",
              children:
                "Registration is mocked for now, but the form and service layer are already ready to connect to your backend API.",
            }),
          ],
        }),
        e.jsxs("div", {
          className: "p-8 md:p-10",
          children: [
            e.jsx("h2", {
              className: "font-display text-3xl font-semibold text-slate-900",
              children: "Register",
            }),
            e.jsx("p", {
              className: "mt-3 text-sm text-slate-600",
              children:
                "Create an account to track orders and speed through checkout.",
            }),
            e.jsxs("form", {
              className: "mt-8 space-y-5",
              onSubmit: c,
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("label", {
                      className:
                        "mb-2 block text-sm font-semibold text-slate-700",
                      children: "Full name",
                    }),
                    e.jsx("input", {
                      required: !0,
                      value: a.name,
                      onChange: (t) =>
                        l((s) => ({ ...s, name: t.target.value })),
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
                      children: "Email",
                    }),
                    e.jsx("input", {
                      type: "email",
                      required: !0,
                      value: a.email,
                      onChange: (t) =>
                        l((s) => ({ ...s, email: t.target.value })),
                      className: "input-field",
                      placeholder: "you@example.com",
                    }),
                  ],
                }),
                e.jsxs("div", {
                  children: [
                    e.jsx("label", {
                      className:
                        "mb-2 block text-sm font-semibold text-slate-700",
                      children: "Password",
                    }),
                    e.jsx("input", {
                      type: "password",
                      required: !0,
                      value: a.password,
                      onChange: (t) =>
                        l((s) => ({ ...s, password: t.target.value })),
                      className: "input-field",
                      placeholder: "Create a password",
                    }),
                  ],
                }),
                e.jsxs("button", {
                  type: "submit",
                  disabled: r,
                  className:
                    "button-primary w-full justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70",
                  children: [
                    r ? "Creating account..." : "Register",
                    e.jsx(x, {}),
                  ],
                }),
              ],
            }),
            e.jsxs("p", {
              className: "mt-6 text-sm text-slate-600",
              children: [
                "Already have an account?",
                " ",
                e.jsx(p, {
                  to: "/login",
                  className: "font-semibold text-brand-600",
                  children: "Login here",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
};
export { b as default };
