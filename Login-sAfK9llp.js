import {
  v as p,
  B as h,
  w as b,
  r as o,
  j as e,
  F as g,
  L as f,
} from "./index-CYbVq9Hr.js";
const w = () => {
  const r = p(),
    d = h(),
    { login: m } = b(),
    [a, l] = o.useState({ email: "", password: "" }),
    [i, c] = o.useState(!1),
    x = async (t) => {
      var n;
      (t.preventDefault(), c(!0));
      const u =
        (await m(a)).user.role === "admin"
          ? "/admin"
          : ((n = d.state) == null ? void 0 : n.from) || "/";
      r(u, { replace: !0 });
    };
  return e.jsx("div", {
    className: "container-shell pb-16 pt-10 md:pt-14",
    children: e.jsxs("div", {
      className:
        "grid gap-8 overflow-hidden rounded-[34px] bg-white shadow-soft lg:grid-cols-2",
      children: [
        e.jsxs("div", {
          className:
            "bg-gradient-to-br from-brand-500 via-brand-600 to-green-500 p-8 text-white md:p-10",
          children: [
            e.jsx("span", {
              className:
                "inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold",
              children: "Demo auth enabled",
            }),
            e.jsx("h1", {
              className: "mt-6 font-display text-4xl font-semibold",
              children: "Welcome back to BlueBasket",
            }),
            e.jsxs("p", {
              className: "mt-4 max-w-md text-sm leading-7 text-white/80",
              children: [
                "Use any email and password to enter the storefront. Emails containing",
                e.jsx("span", {
                  className: "font-semibold",
                  children: " admin",
                }),
                " will open the admin area.",
              ],
            }),
          ],
        }),
        e.jsxs("div", {
          className: "p-8 md:p-10",
          children: [
            e.jsx("h2", {
              className: "font-display text-3xl font-semibold text-slate-900",
              children: "Login",
            }),
            e.jsx("p", {
              className: "mt-3 text-sm text-slate-600",
              children:
                "Sign in with your email to manage orders and checkout.",
            }),
            e.jsxs("form", {
              className: "mt-8 space-y-5",
              onSubmit: x,
              children: [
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
                      placeholder: "Enter password",
                    }),
                  ],
                }),
                e.jsxs("button", {
                  type: "submit",
                  disabled: i,
                  className:
                    "button-primary w-full justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70",
                  children: [i ? "Signing in..." : "Login", e.jsx(g, {})],
                }),
              ],
            }),
            e.jsxs("p", {
              className: "mt-6 text-sm text-slate-600",
              children: [
                "New customer?",
                " ",
                e.jsx(f, {
                  to: "/register",
                  className: "font-semibold text-brand-600",
                  children: "Create an account",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
};
export { w as default };
