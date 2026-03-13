import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";
import { getOrders } from "../services/orderService";
import { formatCurrency, getStatusClasses } from "../utils/constants";

const Orders = () => {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      const orderList = await getOrders();
      setOrders(orderList);
      setLoading(false);
    };

    if (isAuthenticated) {
      loadOrders();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="container-shell pb-16 pt-10 md:pt-14">
        <div className="rounded-[34px] border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center">
          <h1 className="font-display text-3xl font-semibold text-slate-900">
            Login to view your orders
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Order history is linked to the authenticated user and mock storage.
          </p>
          <Link to="/login" className="button-primary mt-6">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell pb-16 pt-10 md:pt-14">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-slate-900">Your orders</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Track recent purchases and show real order history once your API is connected.
        </p>
      </div>

      {loading ? (
        <Loader variant="list" count={3} />
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-[30px] border border-slate-100 bg-white p-6 shadow-card"
            >
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-slate-500">Order ID</p>
                  <h2 className="font-display text-2xl font-semibold text-slate-900">
                    {order.id}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={getStatusClasses(order.status)}>{order.status}</span>
                  <span className="text-sm text-slate-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-start">
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-3xl bg-slate-50 px-5 py-4 text-right">
                  <p className="text-sm text-slate-500">Order total</p>
                  <p className="mt-2 text-2xl font-bold text-brand-600">
                    {formatCurrency(order.total)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
