import { useEffect, useState } from "react";
import { FiClock, FiShoppingBag, FiStar } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { getProductById, getProducts } from "../services/productService";
import { formatCurrency } from "../utils/constants";

const ProductDetails = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      const [productData, allProducts] = await Promise.all([
        getProductById(id),
        getProducts()
      ]);

      setProduct(productData);
      setRelatedProducts(
        allProducts.filter((item) => item.category === productData?.category && item.id !== id)
      );
      setLoading(false);
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container-shell pb-16 pt-10 md:pt-14">
        <Loader />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-shell pb-16 pt-10 md:pt-14">
        <div className="rounded-[30px] border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center">
          <h1 className="font-display text-3xl font-semibold text-slate-900">
            Product not found
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            The product may have been removed or is unavailable.
          </p>
          <Link to="/menu" className="button-primary mt-6">
            Back to menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell space-y-16 pb-16 pt-10 md:pt-14">
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-[34px] border border-slate-100 bg-white shadow-card">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8">
          <span className="inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
            {product.category}
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold text-slate-900">
            {product.name}
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-600">{product.description}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Price</p>
              <p className="mt-2 text-2xl font-bold text-brand-600">
                {formatCurrency(product.price)}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Rating</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-slate-900">
                <FiStar className="text-amber-500" />
                {product.rating}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Prep time</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-slate-900">
                <FiClock className="text-accent-500" />
                {product.prepTime}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={() => addItem(product)} className="button-primary gap-2">
              <FiShoppingBag />
              Add to cart
            </button>
            <Link to="/cart" className="button-secondary">
              View cart
            </Link>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section>
          <h2 className="section-title">You might also like</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.slice(0, 3).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
