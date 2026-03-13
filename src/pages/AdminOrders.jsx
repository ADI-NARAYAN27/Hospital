import { demoOrders, formatCurrency, getStatusClasses } from "../utils/constants";

const AdminOrders = () => (
  <div className="container-shell space-y-8 pb-16 pt-10 md:pt-14">
    <div>
      <h1 className="font-display text-4xl font-semibold text-slate-900">Manage orders</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Order management table ready for real admin endpoints and status updates.
      </p>
    </div>

    <div className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card">
      <div className="space-y-5">
        {demoOrders.map((order) => (
          <div
            key={order.id}
            className="rounded-[28px] border border-slate-100 bg-slate-50 p-5"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-500">Order ID</p>
                <h2 className="font-display text-2xl font-semibold text-slate-900">{order.id}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className={getStatusClasses(order.status)}>{order.status}</span>
                <p className="text-sm text-slate-500">{order.address.fullName}</p>
                <p className="text-sm font-semibold text-brand-600">
                  {formatCurrency(order.total)}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl bg-white px-4 py-3"
                >
                  <span className="text-sm text-slate-600">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AdminOrders;
