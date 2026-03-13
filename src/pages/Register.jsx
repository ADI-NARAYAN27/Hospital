import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    await register(formData);
    navigate("/");
  };

  return (
    <div className="container-shell pb-16 pt-10 md:pt-14">
      <div className="grid gap-8 overflow-hidden rounded-[34px] bg-white shadow-soft lg:grid-cols-2">
        <div className="bg-gradient-to-br from-green-500 via-brand-500 to-brand-700 p-8 text-white md:p-10">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
            Start ordering in minutes
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold">
            Create your BlueBasket account
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
            Registration is mocked for now, but the form and service layer are already ready to
            connect to your backend API.
          </p>
        </div>

        <div className="p-8 md:p-10">
          <h2 className="font-display text-3xl font-semibold text-slate-900">Register</h2>
          <p className="mt-3 text-sm text-slate-600">
            Create an account to track orders and speed through checkout.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Full name</label>
              <input
                required
                value={formData.name}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, name: event.target.value }))
                }
                className="input-field"
                placeholder="Alex Johnson"
              />
            </div>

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
                placeholder="Create a password"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="button-primary w-full justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Creating account..." : "Register"}
              <FiArrowRight />
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand-600">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
