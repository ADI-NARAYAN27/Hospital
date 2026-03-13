import { FiShoppingBag, FiStar } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/constants";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();

  return (
    <div className="group overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/product/${product.id}`} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            {product.category}
          </span>
          <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <FiStar />
            {product.rating}
          </span>
        </div>

        <div>
          <Link
            to={`/product/${product.id}`}
            className="font-display text-xl font-semibold text-slate-900 transition hover:text-brand-600"
          >
            {product.name}
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Starting from</p>
            <p className="text-xl font-bold text-slate-900">{formatCurrency(product.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-600"
          >
            <FiShoppingBag />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
