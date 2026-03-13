import { useDeferredValue, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiSearch } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import { CATEGORIES, PRODUCTS_PER_PAGE } from "../utils/constants";

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const deferredSearch = useDeferredValue(searchTerm);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const productList = await getProducts();
      setProducts(productList);
      setLoading(false);
    };

    loadProducts();
  }, []);

  useEffect(() => {
    const category = searchParams.get("category");

    if (category && category !== selectedCategory) {
      setSelectedCategory(category);
      setCurrentPage(1);
    }

    if (!category && selectedCategory !== "All") {
      setSelectedCategory("All");
      setCurrentPage(1);
    }
  }, [searchParams, selectedCategory]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(deferredSearch.toLowerCase()) ||
      product.description.toLowerCase().includes(deferredSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    if (category === "All") {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("category");
      setSearchParams(nextParams);
      return;
    }

    setSearchParams({ category });
  };

  return (
    <div className="container-shell pb-16 pt-10 md:pt-14">
      <div className="rounded-[32px] bg-gradient-to-br from-brand-50 via-white to-green-50 p-6 shadow-soft md:p-8">
        <h1 className="font-display text-4xl font-semibold text-slate-900 md:text-5xl">
          Explore the menu
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Browse every product, search instantly, and filter categories without needing a backend.
        </p>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search pizza, drinks, breads..."
              className="input-field pl-12"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? "bg-brand-500 text-white shadow-soft"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-900">{filteredProducts.length}</span>{" "}
          products
        </p>
        <p className="text-sm text-slate-500">
          Page {currentPage} of {pageCount}
        </p>
      </div>

      <div className="mt-8">
        {loading ? (
          <Loader variant="cards" />
        ) : paginatedProducts.length ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[30px] border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              No products matched your search
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Try another category or remove a few filters.
            </p>
          </div>
        )}
      </div>

      {!loading && filteredProducts.length > PRODUCTS_PER_PAGE && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            className="button-secondary gap-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiChevronLeft />
            Previous
          </button>

          {Array.from({ length: pageCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentPage(index + 1)}
              className={`h-11 w-11 rounded-full text-sm font-semibold transition ${
                currentPage === index + 1
                  ? "bg-brand-500 text-white shadow-soft"
                  : "border border-slate-200 text-slate-600 hover:border-brand-200 hover:text-brand-600"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
            disabled={currentPage === pageCount}
            className="button-secondary gap-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
            <FiChevronRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;
