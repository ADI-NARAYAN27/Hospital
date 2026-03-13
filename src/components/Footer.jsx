import { FiFacebook, FiInstagram, FiMapPin, FiPhone, FiTwitter } from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="mt-20 border-t border-slate-100 bg-slate-50">
    <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <h3 className="font-display text-2xl font-semibold text-slate-900">BlueBasket</h3>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Modern retail ordering for pizza nights, quick drinks, and warm bakery sides.
        </p>
      </div>

      <div>
        <h4 className="font-display text-lg font-semibold text-slate-900">Quick Links</h4>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <Link to="/" className="block transition hover:text-brand-600">
            Home
          </Link>
          <Link to="/menu" className="block transition hover:text-brand-600">
            Menu
          </Link>
          <Link to="/orders" className="block transition hover:text-brand-600">
            Orders
          </Link>
        </div>
      </div>

      <div>
        <h4 className="font-display text-lg font-semibold text-slate-900">Contact</h4>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <p className="flex items-center gap-3">
            <FiMapPin className="text-brand-500" />
            221 Lakeview Road, Bengaluru
          </p>
          <p className="flex items-center gap-3">
            <FiPhone className="text-brand-500" />
            +91 9876543210
          </p>
        </div>
      </div>

      <div>
        <h4 className="font-display text-lg font-semibold text-slate-900">Social</h4>
        <div className="mt-4 flex items-center gap-3">
          {[FiFacebook, FiInstagram, FiTwitter].map((Icon, index) => (
            <button
              key={index}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-brand-200 hover:text-brand-600"
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
