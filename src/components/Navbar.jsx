import { useState } from "react";
import { FiGrid, FiLogOut, FiMenu, FiShoppingCart, FiUser, FiX } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { NAV_LINKS } from "../utils/constants";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const baseLinkClass =
    "text-sm font-semibold text-slate-600 transition hover:text-brand-600";
  const activeLinkClass = "text-brand-600";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-xl font-bold text-white shadow-soft">
            BB
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-slate-900">BlueBasket</p>
            <p className="text-xs text-slate-500">Retail ordering made simple</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `${baseLinkClass} ${isActive ? activeLinkClass : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `${baseLinkClass} ${isActive ? activeLinkClass : ""}`
              }
            >
              Admin
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/cart"
            className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-brand-200 hover:text-brand-600"
          >
            <FiShoppingCart className="text-lg" />
            <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-accent-500 px-1 text-xs font-bold text-white">
              {itemCount}
            </span>
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2">
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100"
              >
                <FiLogOut />
              </button>
            </div>
          ) : (
            <Link to="/login" className="button-primary gap-2">
              <FiUser />
              Login
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
        >
          {isOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <div className="container-shell space-y-4 py-5">
            <div className="grid gap-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-semibold ${
                      isActive
                        ? "bg-brand-50 text-brand-600"
                        : "text-slate-600 hover:bg-slate-50"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              {isAdmin && (
                <NavLink
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-semibold ${
                      isActive
                        ? "bg-brand-50 text-brand-600"
                        : "text-slate-600 hover:bg-slate-50"
                    }`
                  }
                >
                  <span className="inline-flex items-center gap-2">
                    <FiGrid />
                    Admin
                  </span>
                </NavLink>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="button-secondary flex-1 justify-center gap-2"
              >
                <FiShoppingCart />
                Cart ({itemCount})
              </Link>
              {isAuthenticated ? (
                <button type="button" onClick={logout} className="button-primary flex-1 gap-2">
                  <FiLogOut />
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="button-primary flex-1 justify-center gap-2"
                >
                  <FiUser />
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
