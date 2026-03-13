import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/constants";

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-card sm:flex-row sm:items-center">
      <img
        src={item.image}
        alt={item.name}
        className="h-28 w-full rounded-2xl object-cover sm:w-28"
      />

      <div className="flex-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-900">{item.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{item.category}</p>
            <p className="mt-3 text-lg font-bold text-brand-600">
              {formatCurrency(item.price)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="inline-flex items-center gap-2 rounded-full border border-red-100 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50"
          >
            <FiTrash2 />
            Remove
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="rounded-full p-2 text-slate-700 transition hover:bg-white"
            >
              <FiMinus />
            </button>
            <span className="min-w-12 text-center text-sm font-semibold text-slate-900">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="rounded-full p-2 text-slate-700 transition hover:bg-white"
            >
              <FiPlus />
            </button>
          </div>

          <p className="text-base font-semibold text-slate-900">
            {formatCurrency(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
