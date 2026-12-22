
"use client";

import { useState, useEffect } from "react";

import Header from "../components/header";
import Hero from "../components/hero";
import ProductCard from "../components/productcard";
import Footer from "../components/footer";

import { categories } from "../data/product";

export default function Home() {
    const [cart, setCart] = useState([]);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Filter products
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    // Add product to cart
    function handleAddToCart(product) {
        setCart((previousCart) => [...previousCart, product]);
    }

    // Fetch products from MongoDB
    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch("/api/product");

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setProducts(data.products || []);
            } catch (error) {
                console.error("Product fetching error:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    return (
        <>
            <Header cartCount={cart.length} />

            <main>
                <Hero />

                {/* Categories Section */}
                <section
                    id="categories"
                    className="mx-auto max-w-7xl px-5 py-14 lg:px-8"
                >
                    <div className="text-center">
                        <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
                            Shop by style
                        </p>

                        <h2 className="mt-3 text-3xl font-black text-gray-900">
                            Explore Categories
                        </h2>
                    </div>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                                    activeCategory === category
                                        ? "bg-gray-900 text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Products Section */}
                <section
                    id="products"
                    className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"
                >
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
                                Our collection
                            </p>

                            <h2 className="mt-2 text-3xl font-black text-gray-900">
                                Featured Products
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Discover products selected for you.
                            </p>
                        </div>

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            className="w-full rounded-full border border-gray-200 px-5 py-3 text-sm outline-none transition focus:border-orange-500 md:max-w-xs"
                        />
                    </div>

                    {/* Product Grid */}
                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {loading ? (
                            <p className="col-span-full py-10 text-center">
                                Products loading...
                            </p>
                        ) : (
                            filteredProducts.map((product) => (
                                <ProductCard
                                    key={product._id}
                                    product={product}
                                    onAdd={handleAddToCart}
                                />
                            ))
                        )}
                    </div>

                    {/* No Products Message */}
                    {!loading &&
                        !error &&
                        filteredProducts.length === 0 && (
                            <p className="py-16 text-center text-gray-500">
                                No products found. Try another search.
                            </p>
                        )}

                    {/* Error Message */}
                    {error && (
                        <p className="py-16 text-center text-red-500">
                            {error}
                        </p>
                    )}
                </section>
            </main>

            <Footer />
        </>
    );
}
