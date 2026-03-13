import { FiArrowRight, FiClock, FiShield, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { CATEGORY_CARDS, demoProducts } from "../utils/constants";

const Home = () => {
  const featuredProducts = demoProducts.filter((product) => product.featured).slice(0, 4);

  return (
    <div className="space-y-20 pb-10 pt-10 md:pt-14">
      <section className="container-shell">
        <div className="relative overflow-hidden rounded-[36px] bg-hero-pattern bg-white px-6 py-12 shadow-soft md:px-10 lg:px-14 lg:py-16">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.16),_transparent_58%)] lg:block" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                Fresh retail ordering experience
              </span>
              <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
                Order your favorite pizza, drinks, and breads in one clean flow.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
                A modern storefront built for speed, simple checkout, and easy backend
                integration when your API is ready.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link to="/menu" className="button-primary gap-2">
                  Explore Menu
                  <FiArrowRight />
                </Link>
                <Link to="/admin" className="button-secondary gap-2">
                  View Admin Dashboard
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: FiTruck, label: "Fast Delivery", text: "Orders dispatched in under 30 minutes" },
                  { icon: FiShield, label: "Secure Checkout", text: "Ready for JWT-based backend auth" },
                  { icon: FiClock, label: "Live Ready", text: "Mock data now, API integration later" }
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/60 bg-white/80 p-4">
                    <item.icon className="text-xl text-brand-500" />
                    <h3 className="mt-3 font-semibold text-slate-900">{item.label}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-6 hidden h-32 w-32 rounded-full bg-accent-100 blur-3xl md:block" />
              <div className="absolute -right-2 bottom-0 hidden h-32 w-32 rounded-full bg-brand-100 blur-3xl md:block" />
              <div className="relative grid gap-4 sm:grid-cols-2">
                {demoProducts.slice(0, 4).map((product) => (
                  <div
                    key={product.id}
                    className="rounded-[28px] border border-white/80 bg-white p-4 shadow-card"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-40 w-full rounded-3xl object-cover"
                    />
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                        {product.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="section-title">Shop by category</h2>
            <p className="section-subtitle">
              Curated categories help customers jump straight into the products they want.
            </p>
          </div>
          <Link to="/menu" className="text-sm font-semibold text-brand-600">
            Browse full menu
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CATEGORY_CARDS.map((category) => (
            <Link
              key={category.title}
              to={`/menu?category=${encodeURIComponent(category.title)}`}
              className={`group relative overflow-hidden rounded-[30px] bg-gradient-to-br ${category.accent} p-6 shadow-card transition duration-300 hover:-translate-y-1`}
            >
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-slate-900">
                    {category.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
                    {category.description}
                  </p>
                </div>
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-52 w-full rounded-[26px] object-cover transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="section-title">Featured products</h2>
            <p className="section-subtitle">
              Popular picks that keep conversions high and the storefront visually engaging.
            </p>
          </div>
          <Link to="/menu" className="button-secondary">
            See all products
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
