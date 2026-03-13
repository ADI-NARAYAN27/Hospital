import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { FiBox, FiDollarSign, FiPackage, FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";
import { demoProducts, demoOrders, formatCurrency, revenueData } from "../utils/constants";

const AdminDashboard = () => {
  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const lowInventoryCount = demoProducts.filter((product) => product.stock < 20).length;

  return (
    <div className="container-shell space-y-8 pb-16 pt-10 md:pt-14">
      <div>
        <h1 className="font-display text-4xl font-semibold text-slate-900">Admin dashboard</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Revenue, orders, and inventory widgets powered by demo data and Recharts.
        </p>
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Revenue",
            value: formatCurrency(totalRevenue),
            icon: FiDollarSign,
            tone: "bg-blue-50 text-brand-600"
          },
          {
            label: "Total Orders",
            value: `${demoOrders.length + 24}`,
            icon: FiShoppingBag,
            tone: "bg-green-50 text-accent-600"
          },
          {
            label: "Products",
            value: `${demoProducts.length}`,
            icon: FiPackage,
            tone: "bg-slate-100 text-slate-700"
          },
          {
            label: "Low Inventory",
            value: `${lowInventoryCount}`,
            icon: FiBox,
            tone: "bg-amber-50 text-amber-600"
          }
        ].map((card) => (
          <div key={card.label} className="rounded-[30px] border border-slate-100 bg-white p-6 shadow-card">
            <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${card.tone}`}>
              <card.icon className="text-xl" />
            </div>
            <p className="mt-5 text-sm text-slate-500">{card.label}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-slate-900">
              {card.value}
            </h2>
          </div>
        ))}
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Weekly revenue
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Placeholder metrics ready to bind to backend analytics endpoints.
            </p>
          </div>

          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ fill: "#2563eb", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Orders by day
            </h2>
            <p className="mt-2 text-sm text-slate-500">Daily order volume snapshot.</p>
          </div>

          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="orders" fill="#16a34a" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Link
          to="/admin/products"
          className="rounded-[30px] border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
        >
          <p className="text-sm font-semibold text-brand-600">Product management</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-slate-900">
            Manage inventory and pricing
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Open the products workspace to edit stock, pricing, and CRUD placeholders.
          </p>
        </Link>

        <Link
          to="/admin/orders"
          className="rounded-[30px] border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
        >
          <p className="text-sm font-semibold text-accent-600">Order operations</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-slate-900">
            Review and track incoming orders
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Jump into the orders board to inspect statuses and future admin actions.
          </p>
        </Link>
      </section>

      <section className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-semibold text-slate-900">Inventory status</h2>
          <p className="mt-2 text-sm text-slate-500">
            Products can later be sourced directly from your product management API.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {demoProducts.map((product) => (
            <div key={product.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">{product.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{product.category}</p>
                </div>
                <span
                  className={`status-badge ${
                    product.stock < 20
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {product.stock} in stock
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
