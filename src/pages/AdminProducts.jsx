import { useState } from "react";
import { FiEdit3, FiPlusCircle, FiSearch, FiTrash2 } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { demoProducts, formatCurrency } from "../utils/constants";

const AdminProducts = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = demoProducts.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePlaceholderAction = (label) => toast(label);

  return (
    <div className="container-shell space-y-8 pb-16 pt-10 md:pt-14">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-display text-4xl font-semibold text-slate-900">Manage products</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Product operations are mocked here and can later connect to CRUD APIs.
          </p>
        </div>
        <button
          type="button"
          onClick={() => handlePlaceholderAction("Hook this button to your create-product API")}
          className="button-primary gap-2"
        >
          <FiPlusCircle />
          Add product
        </button>
      </div>

      <div className="rounded-[34px] border border-slate-100 bg-white p-6 shadow-card">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="input-field pl-12"
            placeholder="Search products"
          />
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500">
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Stock</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-slate-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-14 w-14 rounded-2xl object-cover"
                      />
                      <div>
                        <p className="font-semibold text-slate-900">{product.name}</p>
                        <p className="text-xs text-slate-500">{product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{product.category}</td>
                  <td className="px-4 py-4 font-semibold text-slate-900">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`status-badge ${
                        product.stock < 20
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handlePlaceholderAction("Connect edit flow to product update API")
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-brand-200 hover:text-brand-600"
                      >
                        <FiEdit3 />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handlePlaceholderAction("Connect delete flow to product delete API")
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-100 text-red-500 transition hover:bg-red-50"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
