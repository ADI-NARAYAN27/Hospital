import { FiArrowRight, FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import Loader from "../components/Loader";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/constants";

const Cart = () => {
  const { cartItems, loading, subtotal, deliveryFee, total } = useCart();

  if (loading) {
    return (
      <div className="container-shell pb-16 pt-10 md:pt-14">
        <Loader variant="list" count={3} />
      </div>
    );
  }

  if (!cartItems.length) {
    return (
      <div className="container-shell pb-16 pt-10 md:pt-14">
        <div className="rounded-[34px] border border-dashed border-slate-200 bg-gradient-to-br from-slate-50 via-white to-brand-50 px-6 py-16 text-center shadow-soft">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl text-brand-500 shadow-card">
            <FiShoppingBag />
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold text-slate-900">
            Your cart is empty
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Add a few products to see totals, delivery estimates, and checkout details here.
          </p>
          <Link to="/menu" className="button-primary mt-8 gap-2">
            Browse products
            <FiArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell pb-16 pt-10 md:pt-14">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section>
          <div className="mb-6">
            <h1 className="font-display text-4xl font-semibold text-slate-900">Your cart</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Review your order, adjust quantities, and continue to a clean checkout flow.
            </p>
          </div>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-[34px] border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="font-display text-2xl font-semibold text-slate-900">Order summary</h2>

          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery fee</span>
              <span className="font-semibold text-slate-900">{formatCurrency(deliveryFee)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-4">
              <span className="text-base font-semibold text-slate-900">Total</span>
              <span className="text-xl font-bold text-brand-600">{formatCurrency(total)}</span>
            </div>
          </div>

          <Link to="/checkout" className="button-primary mt-8 w-full justify-center gap-2">
            Proceed to checkout
            <FiArrowRight />
          </Link>
          <Link to="/menu" className="button-secondary mt-3 w-full justify-center">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
