import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    const authData = await login(formData);
    const nextPath = authData.user.role === "admin" ? "/admin" : location.state?.from || "/";
    navigate(nextPath, { replace: true });
  };

  return (
    <div className="container-shell pb-16 pt-10 md:pt-14">
      <div className="grid gap-8 overflow-hidden rounded-[34px] bg-white shadow-soft lg:grid-cols-2">
        <div className="bg-gradient-to-br from-brand-500 via-brand-600 to-green-500 p-8 text-white md:p-10">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
            Demo auth enabled
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold">
            Welcome back to BlueBasket
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
            Use any email and password to enter the storefront. Emails containing
            <span className="font-semibold"> admin</span> will open the admin area.
          </p>
        </div>

        <div className="p-8 md:p-10">
          <h2 className="font-display text-3xl font-semibold text-slate-900">Login</h2>
          <p className="mt-3 text-sm text-slate-600">
            Sign in with your email to manage orders and checkout.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, email: event.target.value }))
                }
                className="input-field"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, password: event.target.value }))
                }
                className="input-field"
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="button-primary w-full justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Signing in..." : "Login"}
              <FiArrowRight />
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-600">
            New customer?{" "}
            <Link to="/register" className="font-semibold text-brand-600">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
