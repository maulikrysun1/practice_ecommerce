
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const router = useRouter();

  async function getProducts() {
    try {
      setLoading(true);
      setError(""); 

      const response = await fetch("/api/product");

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const result = await response.json();

      setProducts(
        Array.isArray(result)
          ? result
          : result.products || result.data || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        (product.name || "").toLowerCase().includes(keyword) ||
        (product.category || "").toLowerCase().includes(keyword);

      const stock = Number(product.stock || 0);

      const matchesFilter =
        filter === "All" ||
        (filter === "In Stock" && stock > 10) ||
        (filter === "Low Stock" && stock > 0 && stock <= 10) ||
        (filter === "Out of Stock" && stock <= 0);

      return matchesSearch && matchesFilter;
    });
  }, [products, search, filter]);

  return (
    <div className="min-h-screen bg-[#f6f7f4] text-[#242820]">

         {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-7 flex items-center gap-2 text-sm"
        >
          <button
            type="button"
             onClick={() => router.push("/admin")}
            className="text-gray-500 transition hover:text-[#20251f]"
          >
            Admin
          </button>

          <span className="text-gray-400">/</span>

          <button
            type="button"
            onClick={() => router.push("/admin/products")}
            className="text-gray-500 transition hover:text-[#20251f]"
          >
            Products
          </button>

        </nav>

      {/* HEADER */}
      <header className="flex h-[76px] items-center justify-between border-b border-[#e8eae4] bg-white px-6 md:px-9">
        <div>
          <p className="text-[11px] text-[#969b91]">
            Workspace / Catalogue
          </p>
          <p className="mt-1 text-sm font-semibold">Products</p>
        </div>
      </header>

      <main className="mx-auto max-w-[1450px] space-y-6 p-5 md:p-9">

        {/* PAGE TITLE */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[1.8px] text-[#92988c]">
              PRODUCT MANAGEMENT
            </p>
            <h1 className="mt-2 text-[28px] font-bold tracking-tight">
              Products
            </h1>
            <p className="mt-1 text-sm text-[#92988c]">
              Manage your product catalogue.
            </p>
          </div>

          <Link
            href="/admin/products/add"
            className="flex items-center gap-2 rounded-lg bg-[#20251f] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#3a4433]"
          >
            <span className="text-lg leading-none">+</span>
            Add Product
          </Link>
        </section>

        {/* PRODUCT LISTING */}
        <section className="overflow-hidden rounded-xl border border-[#e7e9e3] bg-white">

          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 md:px-6">
            <div>
              <h2 className="text-base font-bold">All products</h2>
              <p className="mt-1 text-xs text-[#969b91]">
                {filteredProducts.length} products displayed
              </p>
            </div>

            <button
              onClick={getProducts}
              className="rounded-lg border border-[#e5e7e0] px-3.5 py-2 text-xs font-semibold hover:bg-[#f7f8f5]"
            >
              ↻ Refresh
            </button>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="flex flex-col gap-3 border-y border-[#eceee8] bg-[#fafbf9] px-5 py-4 md:flex-row md:items-center md:justify-between md:px-6">

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full max-w-[320px] rounded-lg border border-[#e6e8e1] bg-white px-4 py-2.5 text-xs outline-none focus:border-[#91a366]"
            />

            <div className="flex flex-wrap gap-2">
              {["All", "In Stock", "Low Stock", "Out of Stock"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-3.5 py-2.5 text-[11px] font-semibold ${
                    filter === item
                      ? "bg-[#20251f] text-white"
                      : "border border-[#e6e8e1] bg-white text-[#777e71]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* TABLE */}
          {loading ? (
            <div className="p-16 text-center text-sm text-[#92988c]">
              Loading products...
            </div>
          ) : error ? (
            <div className="p-12 text-center text-sm text-red-600">
              {error}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-16 text-center text-sm text-[#92988c]">
              No products found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#fafbf9]">
                  <tr className="border-b border-[#eceee8] text-[10px] font-bold uppercase tracking-[1px] text-[#969b91]">
                    <th className="px-6 py-4">Product</th>
                    <th className="px-4 py-4">Category</th>
                    <th className="px-4 py-4">Price</th>
                    <th className="px-4 py-4">Stock</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-6 py-4">Badge</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#eff0eb]">
                  {filteredProducts.map((product) => {
                    const stock = Number(product.stock || 0);

                    return (
                      <tr
                        key={product._id}
                        className="transition hover:bg-[#fafbf9]"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#eceee8] bg-[#f4f5f1]">
                              {product.image ? (
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : null}
                            </div>

                            <div>
                              <p className="text-xs font-semibold">
                                {product.name}
                              </p>
                              <p className="mt-1 text-[10px] text-[#9a9e94]">
                                {product.description || "No description"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 text-xs text-[#777e71]">
                          {product.category || "—"}
                        </td>

                        <td className="px-4 py-4 text-xs font-semibold">
                          ₹{Number(product.price || 0).toLocaleString("en-IN")}
                        </td>

                        <td className="px-4 py-4 text-xs font-semibold">
                          {stock}
                        </td>

                        <td className="px-4 py-4">
                          <span className={`rounded-md px-2.5 py-1.5 text-[10px] font-semibold ${
                            stock > 10
                              ? "bg-[#edf3e7] text-[#658047]"
                              : stock > 0
                              ? "bg-[#fbf2e5] text-[#a97936]"
                              : "bg-[#f9eae7] text-[#b76559]"
                          }`}>
                            {stock > 10
                              ? "In Stock"
                              : stock > 0
                              ? "Low Stock"
                              : "Out of Stock"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-xs text-[#777e71]">
                          {product.badge || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-[#eceee8] px-6 py-4">
            <p className="text-[11px] text-[#969b91]">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
