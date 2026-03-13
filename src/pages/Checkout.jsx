import { useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orderService";
import { formatCurrency } from "../utils/constants";

const initialForm = {
  fullName: "",
  phone: "",
  street: "",
  city: "",
  zipCode: ""
};

const Checkout = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cartItems, subtotal, deliveryFee, total, clearCart } = useCart();
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!cartItems.length) {
      toast.error("Your cart is empty");
      navigate("/menu");
      return;
    }

    if (!isAuthenticated) {
      toast.error("Please login before placing an order");
      navigate("/login");
      return;
    }

    setSubmitting(true);

    await createOrder({
      items: cartItems,
      total,
      address: formData
    });

    clearCart();
    toast.success("Order placed successfully");
    navigate("/orders");
  };

  return (
    <div className="container-shell pb-16 pt-10 md:pt-14">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8">
          <h1 className="font-display text-4xl font-semibold text-slate-900">Checkout</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Capture delivery details here and connect this form to your backend later.
          </p>

          <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full name
              </label>
              <input
                required
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="input-field"
                placeholder="Alex Johnson"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Phone</label>
              <input
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="input-field"
                placeholder="+91 9876543210"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">ZIP Code</label>
              <input
                required
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                className="input-field"
                placeholder="560001"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">Street</label>
              <input
                required
                name="street"
                value={formData.street}
                onChange={handleChange}
                className="input-field"
                placeholder="221 Lakeview Road"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">City</label>
              <input
                required
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="input-field"
                placeholder="Bengaluru"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="button-primary w-full justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <FiCheckCircle />
                {submitting ? "Placing order..." : "Place order"}
              </button>
            </div>
          </form>
        </section>

        <aside className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="font-display text-2xl font-semibold text-slate-900">Order summary</h2>

          <div className="mt-6 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">Qty {item.quantity}</p>
                </div>
                <p className="font-semibold text-slate-900">
                  {formatCurrency(item.quantity * item.price)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4 border-t border-dashed border-slate-200 pt-6 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery fee</span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(deliveryFee)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-base font-semibold text-slate-900">Total</span>
              <span className="text-xl font-bold text-brand-600">{formatCurrency(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
