
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");

    async function fetchProducts() {
        try {
            const response = await fetch("/api/product");

            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await response.json();
            setProducts(data.products || []);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    async function handleDelete(id, name) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${name}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            setError("");

            const response = await fetch("/api/product", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete product");
            }

            setProducts((previousProducts) =>
                previousProducts.filter((product) => product._id !== id)
            );
        } catch (error) {
            setError(error.message);
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <main className="min-h-screen bg-gray-100 p-6 md:p-10">

            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-3xl font-black text-gray-900">
                        Product Management
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Manage all your store products.
                    </p>
                </div>

                <Link
                    href="/admin"
                    className="rounded-full bg-gray-900 px-6 py-3 text-center text-sm font-bold text-white"
                >
                    Back to Dashboard
                </Link>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center justify-between gap-3">
                    <h2 className="text-xl font-bold text-gray-900">
                        All Products ({products.length})
                    </h2>

                    <Link
                        href="/admin/products/add"
                        className="rounded-full bg-orange-600 px-5 py-3 text-sm font-bold text-white hover:bg-orange-700"
                    >
                        + Add Product
                    </Link>
                </div>

                {error && (
                    <p className="mb-4 text-sm text-red-600">{error}</p>
                )}

                {loading ? (
                    <p className="py-10 text-center text-gray-500">
                        Loading products...
                    </p>
                ) : products.length === 0 ? (
                    <p className="py-10 text-center text-gray-500">
                        No products found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b bg-gray-50 text-gray-500">
                                <tr>
                                    <th className="p-4">Product</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Stock</th>
                                    <th className="p-4">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((product) => (
                                    <tr key={product._id} className="border-b">
                                        <td className="p-4 font-semibold text-gray-900">
                                            {product.name}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {product.category}
                                        </td>

                                        <td className="p-4 font-semibold">
                                            ₹{Number(product.price).toLocaleString("en-IN")}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {product.stock}
                                        </td>

                                        <td className="p-4">
                                            <button
                                                onClick={() =>
                                                    handleDelete(product._id, product.name)
                                                }
                                                disabled={deletingId === product._id}
                                                className="rounded-lg bg-red-100 px-4 py-2 font-semibold text-red-600 hover:bg-red-200 disabled:opacity-50"
                                            >
                                                {deletingId === product._id
                                                    ? "Deleting..."
                                                    : "Delete"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </main>
    );
}
