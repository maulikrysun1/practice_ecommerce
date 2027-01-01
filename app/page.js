
"use client";

import { useEffect, useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import { categories } from "../data/product";

const categoryImages = [
  {
    name: "All",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
    subtitle: "Explore everything",
    number: "01",
  },
  {
    name: "Clothing",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    subtitle: "Everyday essentials",
    number: "02",
  },
  {
    name: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    subtitle: "Step into style",
    number: "03",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    subtitle: "The finishing touch",
    number: "04",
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

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <Header
        cart={cart}
        cartCount={cartCount}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
      />

      <main className="overflow-hidden bg-white text-[#171717]">

        {/* HERO */}
        <section className="bg-[#f5f3ef]">
          <div className="mx-auto grid max-w-[1440px] lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]">

            <div className="flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-[2px] w-9 bg-orange-500" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-600">
                  Discover your everyday style
                </span>
              </div>

              <h1 className="max-w-[620px] text-[54px] font-black leading-[0.98] tracking-[-0.065em] sm:text-7xl xl:text-[88px]">
                Style that
                <br />
                speaks
                <br />
                <span className="text-orange-500">for you.</span>
              </h1>

              <p className="mt-8 max-w-[390px] text-sm leading-7 text-neutral-500 sm:text-base">
                Discover a thoughtfully selected collection
                of everyday essentials, timeless pieces and
                products made to complement your lifestyle.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <button
                  onClick={scrollToProducts}
                  className="group flex items-center gap-5 bg-[#171717] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-orange-500"
                >
                  Explore collection
                  <span className="text-lg transition group-hover:translate-x-1">
                    →
                  </span>
                </button>

                <a
                  href="#categories"
                  className="text-xs font-bold text-neutral-700 underline decoration-orange-500 underline-offset-8 transition hover:text-orange-600"
                >
                  Browse categories
                </a>
              </div>

              <div className="mt-16 grid max-w-[400px] grid-cols-2 border-t border-neutral-300 pt-6">
                <div>
                  <p className="text-2xl font-black">01</p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    Curated collections
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black">02</p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    Everyday essentials
                  </p>
                </div>
              </div>
            </div>

            <div className="relative min-h-[430px] overflow-hidden lg:min-h-[650px]">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600"
                alt="MYSHOP fashion collection"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />

              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between sm:bottom-12 sm:left-12 sm:right-12">
                <div className="max-w-[280px] text-white">
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-orange-300">
                    The MYSHOP edit
                  </p>
                  <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                    Make every day
                    <br />
                    look better.
                  </h2>
                </div>

                <span className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/60 text-xl text-white sm:flex">
                  ↗
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* BENEFITS */}
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-neutral-200 px-5 py-2 md:grid-cols-4 md:divide-y-0">
            {[
              ["01", "Quality products"],
              ["02", "Secure shopping"],
              ["03", "Easy ordering"],
              ["04", "Customer support"],
            ].map(([number, label]) => (
              <div key={number} className="flex items-center gap-3 px-4 py-5 sm:justify-center">
                <span className="text-[10px] font-bold text-orange-500">
                  {number}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-neutral-700 sm:text-xs">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CATEGORIES */}
        <section
          id="categories"
          className="mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-8"
        >
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-orange-600">
                Find your style
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
                Shop by category<span className="text-orange-500">.</span>
              </h2>
            </div>

            <p className="max-w-[300px] text-xs leading-6 text-neutral-500">
              Explore collections selected to make everyday
              shopping more inspiring.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {categoryImages.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setActiveCategory(
                    allCategories.includes(item.name)
                      ? item.name
                      : "All"
                  );
                  scrollToProducts();
                }}
                className="group relative aspect-[3/4] overflow-hidden bg-neutral-100 text-left"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition group-hover:from-black/90" />

                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-orange-300">
                    COLLECTION {item.number}
                  </p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[10px] text-white/70 sm:text-xs">
                    {item.subtitle}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/30 pt-3">
                    <span className="text-[9px] font-bold uppercase tracking-widest">
                      Explore
                    </span>
                    <span className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* PRODUCTS */}
        <section
          id="products"
          className="bg-[#f7f6f3] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-orange-600">
                  Handpicked for you
                </p>
                <h2 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
                  The collection<span className="text-orange-500">.</span>
                </h2>
                <p className="mt-3 text-xs leading-6 text-neutral-500">
                  Discover products worth adding to your life.
                </p>
              </div>

              <div className="w-full lg:max-w-[330px]">
                <label className="mb-2 block text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                  Search the collection
                </label>

                <div className="flex items-center border-b border-neutral-400 transition focus-within:border-orange-500">
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="What are you looking for?"
                    className="w-full bg-transparent py-3 text-xs outline-none placeholder:text-neutral-400"
                  />
                  <span className="text-xl text-neutral-500">⌕</span>
                </div>
              </div>
            </div>

            {/* FILTERS */}
            <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-neutral-300 pb-5">
              {allCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-3 text-[9px] font-bold uppercase tracking-[0.12em] transition ${
                    activeCategory === category
                      ? "bg-[#171717] text-white"
                      : "border border-neutral-300 bg-transparent text-neutral-600 hover:border-[#171717] hover:text-[#171717]"
                  }`}
                >
                  {category}
                </button>
              ))}

              <span className="ml-auto text-[10px] font-medium text-neutral-500">
                {loading
                  ? "Loading..."
                  : `${filteredProducts.length} products`}
              </span>
            </div>

            {/* PRODUCT GRID */}
            {loading ? (
              <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="aspect-[3/4] bg-neutral-200" />
                    <div className="mt-4 h-3 w-3/4 bg-neutral-200" />
                    <div className="mt-3 h-3 w-1/3 bg-neutral-200" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <p className="py-20 text-center text-sm text-red-600">
                {error}
              </p>
            ) : filteredProducts.length === 0 ? (
              <div className="py-24 text-center">
                <p className="text-2xl font-black">
                  No products found.
                </p>
                <p className="mt-3 text-xs text-neutral-500">
                  Try another search or category.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-6 border-b border-orange-500 pb-1 text-[10px] font-bold uppercase tracking-widest text-orange-600"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
                {filteredProducts.map((product) => (
                  <article
                    key={product._id}
                    className="group min-w-0"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#eae9e5]">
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
                        <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[8px] font-bold uppercase tracking-[0.12em] text-neutral-900 shadow-sm">
                          {product.badge}
                        </span>
                      )}

                      {Number(product.stock || 0) <= 0 && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                          <span className="border border-white px-4 py-2 text-[9px] font-bold uppercase tracking-widest text-white">
                            Out of stock
                          </span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        disabled={Number(product.stock || 0) <= 0}
                        className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 bg-white py-3 text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-900 transition hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 max-sm:translate-y-0 max-sm:opacity-100 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
                      >
                        Add to cart <span className="text-base">+</span>
                      </button>
                    </div>

                    <div className="pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[9px] font-bold uppercase tracking-[0.15em] text-neutral-400">
                          {product.category || "Collection"}
                        </p>

                        {product.rating ? (
                          <span className="shrink-0 text-[10px] font-medium text-neutral-500">
                            ★ {product.rating}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2 line-clamp-2 min-h-[38px] text-xs font-bold leading-5 text-neutral-900 sm:text-sm">
                        {product.name}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-black text-neutral-950">
                          ₹{Number(product.price || 0).toLocaleString("en-IN")}
                        </span>

                        {product.oldPrice &&
                          Number(product.oldPrice) > Number(product.price) && (
                            <span className="text-[10px] text-neutral-400 line-through">
                              ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                            </span>
                          )}
                      </div>

                      <p className="mt-2 text-[9px] font-medium text-neutral-400">
                        {Number(product.stock || 0) > 0
                          ? "Available for purchase"
                          : "Currently unavailable"}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="mt-14 border-t border-neutral-300 pt-5 text-center">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
          </div>
        </section>

        {/* PROMOTIONAL SECTION */}
        <section className="relative overflow-hidden bg-[#171717] px-5 py-24 text-white sm:py-32">
          <div className="pointer-events-none absolute -right-32 -top-48 h-[500px] w-[500px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-16 -top-32 h-[360px] w-[360px] rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-orange-400">
              A little more than shopping
            </p>

            <h2 className="mt-7 text-4xl font-black leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Good choices.
              <br />
              Better everyday living<span className="text-orange-500">.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-lg text-xs leading-7 text-neutral-400 sm:text-sm">
              Find products that match your taste, fit your
              lifestyle and make every purchase worthwhile.
            </p>

            <button
              onClick={scrollToProducts}
              className="mt-10 bg-orange-500 px-8 py-4 text-[9px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-neutral-950"
            >
              Discover the collection →
            </button>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
