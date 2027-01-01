
"use client";

import { useEffect, useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import { categories } from "../data/product";

const categoryImages = [
    {
        name: "All",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700",
        subtitle: "Explore everything",
    },
    {
        name: "Clothing",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
        subtitle: "Everyday essentials",
    },
    {
        name: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        subtitle: "Step into style",
    },
    {
        name: "Accessories",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
        subtitle: "The finishing touch",
    },
];

export default function Home() {
    const [cart, setCart] = useState([]);
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const allCategories = [
        "All",
        ...categories.filter((item) => item !== "All"),
    ];

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch("/api/product");

                if (!response.ok) {
                    throw new Error("Unable to load products.");
                }

                const data = await response.json();
                setProducts(data.products || []);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    function handleAddToCart(product) {
        const stock = Number(product.stock || 0);

        if (stock <= 0) {
            alert("Sorry, this product is out of stock.");
            return;
        }

        setCart((previous) => {
            const existing = previous.find(
                (item) => item._id === product._id
            );

            if (existing) {
                if (existing.quantity >= stock) {
                    alert(`Only ${stock} units are available.`);
                    return previous;
                }

                return previous.map((item) =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...previous, { ...product, quantity: 1 }];
        });
    }

    function handleUpdateQuantity(productId, change) {
        setCart((previous) =>
            previous.map((item) => {
                if (item._id !== productId) return item;

                const next = item.quantity + change;

                if (next > Number(item.stock || 0)) {
                    alert(`Only ${item.stock} units are available.`);
                    return item;
                }

                return { ...item, quantity: Math.max(1, next) };
            })
        );
    }

    function handleRemoveFromCart(productId) {
        setCart((previous) =>
            previous.filter((item) => item._id !== productId)
        );
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Header
                cart={cart}
                cartCount={cartCount}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveFromCart}
            />

            <main className="bg-white text-[#171717]">

                {/* EDITORIAL HERO */}
                <section className="relative overflow-hidden bg-[#171717] text-white">
                    <div className="mx-auto grid min-h-[620px] max-w-[1440px] grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">

                        <div className="relative z-10 flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">
                            <div className="mb-8 flex items-center gap-3">
                                <span className="h-px w-10 bg-orange-500" />
                                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-orange-400">
                                    The new collection / 2026
                                </span>
                            </div>

                            <h1 className="max-w-2xl text-6xl font-black leading-[0.98] tracking-[-0.06em] sm:text-7xl xl:text-[88px]">
                                Everyday
                                <br />
                                style.
                                <br />
                                <span className="text-orange-500">
                                    Elevated.
                                </span>
                            </h1>

                            <p className="mt-8 max-w-md text-sm leading-7 text-neutral-400 sm:text-base">
                                Discover thoughtfully selected products
                                that bring together quality, comfort
                                and contemporary style.
                            </p>

                            <div className="mt-10 flex flex-wrap items-center gap-5">
                                <a
                                    href="#products"
                                    className="rounded-full bg-orange-500 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-orange-600"
                                >
                                    Shop collection →
                                </a>

                                <a
                                    href="#categories"
                                    className="text-xs font-semibold text-white underline underline-offset-8 transition hover:text-orange-400"
                                >
                                    Explore categories
                                </a>
                            </div>

                            <div className="mt-16 flex gap-12 border-t border-white/15 pt-7">
                                <div>
                                    <p className="text-2xl font-bold">01</p>
                                    <p className="mt-1 text-[10px] uppercase tracking-widest text-neutral-500">
                                        New arrivals
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">02</p>
                                    <p className="mt-1 text-[10px] uppercase tracking-widest text-neutral-500">
                                        Everyday essentials
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative min-h-[440px] lg:min-h-full">
                            <img
                                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400"
                                alt="Modern fashion store collection"
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/30 via-transparent to-black/10" />

                            <div className="absolute bottom-8 right-8 max-w-[220px] border border-white/30 bg-black/35 p-5 backdrop-blur-md">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-orange-300">
                                    Curated selection
                                </p>
                                <p className="mt-2 text-xl font-bold text-white">
                                    Find your next favourite.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* TRUST STRIP */}
                <section className="border-b border-neutral-200 bg-white">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-neutral-200 px-5 py-6 md:grid-cols-4">
                        {[
                            ["01", "Quality products"],
                            ["02", "Secure shopping"],
                            ["03", "Easy ordering"],
                            ["04", "Customer support"],
                        ].map(([number, label]) => (
                            <div key={number} className="px-3 py-2 text-center">
                                <p className="text-[10px] font-bold tracking-widest text-orange-600">
                                    {number}
                                </p>
                                <p className="mt-1 text-xs font-semibold text-neutral-800">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CATEGORY EDITORIAL */}
                <section id="categories" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">

                    <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-orange-600">
                                Find your style
                            </p>
                            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                                Shop by category<span className="text-orange-500">.</span>
                            </h2>
                        </div>

                        <p className="max-w-xs text-sm leading-6 text-neutral-500">
                            Explore collections selected to make
                            everyday shopping more inspiring.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {categoryImages.map((item, index) => (
                            <button
                                key={item.name}
                                type="button"
                                onClick={() => {
                                    setActiveCategory(
                                        allCategories.includes(item.name)
                                            ? item.name
                                            : "All"
                                    );
                                    document.getElementById("products")
                                        ?.scrollIntoView({ behavior: "smooth" });
                                }}
                                className={`group relative overflow-hidden bg-neutral-100 text-left ${
                                    index === 0
                                        ? "col-span-2 aspect-[1.5] lg:col-span-1 lg:aspect-[3/4]"
                                        : "aspect-[3/4]"
                                }`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                                <div className="absolute bottom-0 left-0 p-5 text-white sm:p-7">
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-300">
                                        Collection
                                    </p>
                                    <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                                        {item.name}
                                    </h3>
                                    <p className="mt-1 text-xs text-white/70">
                                        {item.subtitle}
                                    </p>
                                    <span className="mt-5 inline-block text-xs font-bold">
                                        Explore →
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* PRODUCT COLLECTION */}
                <section id="products" className="bg-[#F5F4F0] py-24">
                    <div className="mx-auto max-w-7xl px-5 lg:px-8">

                        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-orange-600">
                                    The selection
                                </p>
                                <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                                    Made to be loved<span className="text-orange-500">.</span>
                                </h2>
                                <p className="mt-3 text-sm text-neutral-500">
                                    Discover pieces worth adding to your collection.
                                </p>
                            </div>

                            <div className="w-full lg:max-w-sm">
                                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                                    Find something you love
                                </label>
                                <div className="flex border-b-2 border-neutral-300 focus-within:border-orange-500">
                                    <input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search products..."
                                        className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-neutral-400"
                                    />
                                    <span className="py-3 text-xl">⌕</span>
                                </div>
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div className="mt-12 flex flex-wrap items-center gap-3 border-b border-neutral-300 pb-5">
                            {allCategories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-5 py-2.5 text-xs font-bold transition ${
                                        activeCategory === category
                                            ? "bg-neutral-950 text-white"
                                            : "border border-neutral-300 text-neutral-600 hover:border-neutral-950 hover:text-neutral-950"
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}

                            <span className="ml-auto text-xs text-neutral-500">
                                {loading
                                    ? "Loading..."
                                    : `${filteredProducts.length} products`}
                            </span>
                        </div>

                        {/* Products */}
                        {loading ? (
                            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
                                {Array.from({ length: 8 }).map((_, index) => (
                                    <div key={index} className="animate-pulse">
                                        <div className="aspect-[3/4] bg-neutral-200" />
                                        <div className="mt-4 h-4 w-3/4 bg-neutral-200" />
                                        <div className="mt-3 h-4 w-1/3 bg-neutral-200" />
                                    </div>
                                ))}
                            </div>
                        ) : error ? (
                            <p className="py-20 text-center text-sm text-red-600">
                                {error}
                            </p>
                        ) : filteredProducts.length === 0 ? (
                            <div className="py-24 text-center">
                                <p className="text-2xl font-bold">
                                    Nothing found.
                                </p>
                                <p className="mt-2 text-sm text-neutral-500">
                                    Try another search or category.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setActiveCategory("All");
                                    }}
                                    className="mt-5 text-xs font-bold text-orange-600 underline"
                                >
                                    Clear filters
                                </button>
                            </div>
                        ) : (
                            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
                                {filteredProducts.map((product) => (
                                    <article key={product._id} className="group">
                                        <div className="relative aspect-[3/4] overflow-hidden bg-white">
                                            <img
                                                src={product.image || "/images/placeholder.jpg"}
                                                alt={product.name}
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = "/images/placeholder.jpg";
                                                }}
                                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                            />

                                            {product.badge && (
                                                <span className="absolute left-3 top-3 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-neutral-900">
                                                    {product.badge}
                                                </span>
                                            )}

                                            {Number(product.stock || 0) <= 0 && (
                                                <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-xs font-bold uppercase tracking-widest text-white">
                                                    Out of stock
                                                </span>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => handleAddToCart(product)}
                                                disabled={Number(product.stock || 0) <= 0}
                                                className="absolute bottom-3 left-3 right-3 translate-y-3 bg-white py-3 text-[10px] font-bold uppercase tracking-widest text-neutral-950 opacity-0 transition duration-300 hover:bg-orange-500 hover:text-white group-hover:translate-y-0 group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-50 max-sm:translate-y-0 max-sm:opacity-100"
                                            >
                                                Add to cart +
                                            </button>
                                        </div>

                                        <div className="pt-4">
                                            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                                                {product.category || "Collection"}
                                            </p>

                                            <h3 className="mt-2 line-clamp-2 text-sm font-bold text-neutral-900">
                                                {product.name}
                                            </h3>

                                            <div className="mt-3 flex items-center justify-between gap-2">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="text-sm font-black">
                                                        ₹{Number(product.price || 0).toLocaleString("en-IN")}
                                                    </span>

                                                    {product.oldPrice && (
                                                        <span className="text-xs text-neutral-400 line-through">
                                                            ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                                                        </span>
                                                    )}
                                                </div>

                                                {product.rating && (
                                                    <span className="text-[10px] text-neutral-500">
                                                        ★ {product.rating}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* BRAND MESSAGE */}
                <section className="bg-white px-5 py-24">
                    <div className="mx-auto max-w-4xl text-center">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-600">
                            A little more than shopping
                        </p>

                        <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-6xl">
                            Good choices.
                            <br />
                            Great everyday living<span className="text-orange-500">.</span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-500">
                            Find products that match your taste, fit your
                            lifestyle and make every purchase worthwhile.
                        </p>

                        <a
                            href="#products"
                            className="mt-9 inline-flex bg-neutral-950 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-orange-500"
                        >
                            Discover the collection →
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
