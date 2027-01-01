
"use client";

import { useEffect, useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import { categories } from "../data/product";

const heroSlides = [
  {
    eyebrow: "NEW SEASON COLLECTION",
    title: "Modern",
    highlight: "Essentials.",
    description:
      "Fashion, footwear, accessories and more — all in one place. Discover your everyday favourites.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400",
    offer: "40% OFF",
    caption: "Look good. Feel even better.",
  },
  {
    eyebrow: "FRESH ARRIVALS",
    title: "Discover",
    highlight: "Your Style.",
    description:
      "Explore new arrivals and refresh your everyday wardrobe with pieces you will love.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400",
    offer: "NEW IN",
    caption: "Your next favourite is here.",
  },
  {
    eyebrow: "STYLE THAT MOVES",
    title: "Step Into",
    highlight: "Something New.",
    description:
      "Find the perfect footwear and accessories to complement your everyday lifestyle.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400",
    offer: "TRENDING",
    caption: "Make every step count.",
  },
];

const categoryItems = [
  {
    name: "Clothing",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
  },
  {
    name: "Footwear",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    name: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500",
  },
  {
    name: "More",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
  },
];

export default function Home() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const allCategories = [
    "All",
    ...categories.filter((item) => item !== "All"),
  ];

  // Fetch products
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

  // Automatic hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Add product to cart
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

  // Update cart quantity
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

  // Remove product from cart
  function handleRemoveFromCart(productId) {
    setCart((previous) =>
      previous.filter((item) => item._id !== productId)
    );
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Product filtering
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
    document.getElementById("collection")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const selectCategory = (name) => {
    const matchingCategory = allCategories.find(
      (category) =>
        category.toLowerCase() === name.toLowerCase()
    );

    setActiveCategory(matchingCategory || "All");
    scrollToProducts();
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const currentSlide = heroSlides[activeSlide];

  return (
    <>
      {/* TOP ANNOUNCEMENT */}
      <div className="bg-[#192033] px-4 py-2 text-center text-[10px] font-medium tracking-wide text-white sm:text-xs">
        ✦ Free Shipping on Orders Above ₹999
        <span className="mx-4 hidden text-white/40 sm:inline">
          |
        </span>
        <span className="hidden sm:inline">
          Easy Returns &nbsp; | &nbsp; Secure Payments
        </span>
      </div>

      {/* EXISTING HEADER */}
      <Header
        cart={cart}
        cartCount={cartCount}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
      />

      <main className="overflow-hidden bg-[#fffdf9] text-[#192033]">

        {/* HERO IMAGE SLIDER */}
        <section className="relative overflow-hidden bg-[#f8eee5]">
          <div className="mx-auto grid max-w-[1440px] lg:min-h-[560px] lg:grid-cols-[0.85fr_1.15fr]">

            {/* LEFT CONTENT */}
            <div className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-12 lg:pl-16 xl:pl-24">

              <p className="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-orange-600">
                {currentSlide.eyebrow}
              </p>

              <h1
                key={activeSlide}
                className="max-w-[580px] text-[52px] font-black leading-[0.94] tracking-[-0.065em] sm:text-7xl xl:text-[82px]"
              >
                {currentSlide.title}
                <br />
                <span className="italic text-orange-600">
                  {currentSlide.highlight}
                </span>
              </h1>

              <p className="mt-7 max-w-[390px] text-sm leading-7 text-[#60616a]">
                {currentSlide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  onClick={scrollToProducts}
                  className="rounded-full bg-orange-600 px-8 py-4 text-xs font-bold text-white shadow-lg shadow-orange-600/20 transition hover:-translate-y-1 hover:bg-[#192033]"
                >
                  Shop Now <span className="ml-2">→</span>
                </button>

                <a
                  href="#categories"
                  className="text-xs font-bold text-[#192033] transition hover:text-orange-600"
                >
                  ◉ &nbsp; Explore categories
                </a>
              </div>

              {/* SLIDER PAGINATION */}
              <div className="mt-12 flex items-center gap-3">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.eyebrow}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeSlide === index
                        ? "w-10 bg-orange-600"
                        : "w-4 bg-neutral-300 hover:bg-orange-400"
                    }`}
                  />
                ))}

                <span className="ml-2 text-[10px] font-bold text-neutral-500">
                  0{activeSlide + 1} / 0{heroSlides.length}
                </span>
              </div>

              <div className="mt-10 flex gap-8 text-[10px] font-semibold text-[#777780]">
                <span>
                  <b className="block text-sm text-[#192033]">01</b>
                  New arrivals
                </span>
                <span>
                  <b className="block text-sm text-[#192033]">02</b>
                  Best sellers
                </span>
                <span>
                  <b className="block text-sm text-[#192033]">03</b>
                  Trending now
                </span>
              </div>
            </div>

            {/* RIGHT SLIDER IMAGE */}
            <div className="relative min-h-[420px] overflow-hidden sm:min-h-[540px]">

              {heroSlides.map((slide, index) => (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.eyebrow}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                    activeSlide === index
                      ? "z-[1] opacity-100"
                      : "z-0 opacity-0"
                  }`}
                />
              ))}

              <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#f8eee5]/20 via-transparent to-black/10" />

              {/* OFFER CARD */}
              <div className="absolute right-5 top-10 z-[3] rounded-[22px] bg-orange-500 p-5 text-white shadow-xl sm:right-10 sm:top-16 sm:p-7">
                <p className="text-[9px] font-bold uppercase tracking-widest">
                  Special selection
                </p>

                <p className="mt-2 text-3xl font-black leading-none sm:text-4xl">
                  {currentSlide.offer}
                </p>

                <p className="mt-2 text-[10px]">
                  Discover your favourites
                </p>
              </div>

              {/* IMAGE CAPTION */}
              <div className="absolute bottom-6 left-5 z-[3] rounded-2xl border border-white/30 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:bottom-10 sm:left-10">
                <p className="text-[9px] font-bold uppercase tracking-widest text-orange-600">
                  The MYSHOP edit
                </p>
                <p className="mt-1 text-lg font-black">
                  {currentSlide.caption}
                </p>
              </div>

              {/* PREVIOUS / NEXT BUTTONS */}
              <div className="absolute bottom-6 right-5 z-[4] flex gap-2 sm:bottom-10 sm:right-10">
                <button
                  onClick={previousSlide}
                  aria-label="Previous slide"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/90 text-lg text-[#192033] shadow-md transition hover:bg-orange-600 hover:text-white"
                >
                  ←
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/90 text-lg text-[#192033] shadow-md transition hover:bg-orange-600 hover:text-white"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5">
          <div className="grid grid-cols-2 gap-3 rounded-[24px] border border-[#f0e6de] bg-white px-5 py-6 shadow-[0_12px_35px_rgba(25,32,51,0.07)] md:grid-cols-4 md:gap-0">
            {[
              ["♧", "Free Shipping", "On orders above ₹999"],
              ["↻", "Easy Returns", "Hassle-free & quick"],
              ["◇", "Secure Payments", "100% safe & trusted"],
              ["♧", "Customer Support", "We're here to help"],
            ].map(([icon, title, description]) => (
              <div
                key={title}
                className="flex items-center gap-3 border-[#eee5de] px-2 py-2 md:justify-center md:border-r last:md:border-r-0"
              >
                <span className="text-3xl font-light text-orange-600">
                  {icon}
                </span>
                <div>
                  <p className="text-xs font-bold">{title}</p>
                  <p className="mt-1 text-[9px] text-neutral-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CATEGORIES */}
        <section
          id="categories"
          className="mx-auto max-w-7xl px-5 py-20 lg:px-8"
        >
          <div className="grid gap-8 md:grid-cols-[210px_1fr] md:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-orange-600">
                Find your style
              </p>

              <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-0.06em]">
                Shop by
                <br />
                <span className="text-orange-600">Category.</span>
              </h2>

              <p className="mt-3 text-xs leading-6 text-neutral-500">
                A world of everyday favourites,
                all in one place.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-5 sm:grid-cols-6">
              {categoryItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => selectCategory(item.name)}
                  className="group flex min-w-0 flex-col items-center"
                >
                  <div className="aspect-square w-full max-w-[116px] overflow-hidden rounded-full bg-[#f1e9e2] p-1 transition duration-300 group-hover:-translate-y-2 group-hover:bg-orange-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full rounded-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <span className="mt-3 text-center text-[10px] font-bold sm:text-xs">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PROMOTIONAL BANNERS */}
        <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-20 md:grid-cols-2 lg:px-8">

          <div className="group relative min-h-[230px] overflow-hidden rounded-[22px] bg-[#bd542e]">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000"
              alt="Trending footwear"
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#963d25]/90 via-[#bd542e]/45 to-transparent" />

            <div className="relative flex h-full min-h-[230px] flex-col items-start justify-center p-7 text-white sm:p-9">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-100">
                Step into something new
              </p>

              <h3 className="mt-3 text-3xl font-black leading-tight">
                Trending
                <br />
                Footwear
              </h3>

              <button
                onClick={() => selectCategory("Footwear")}
                className="mt-5 rounded-full bg-white px-5 py-3 text-[10px] font-bold text-[#192033] transition hover:bg-[#192033] hover:text-white"
              >
                Explore shoes →
              </button>
            </div>
          </div>

          <div className="group relative min-h-[230px] overflow-hidden rounded-[22px] bg-[#dcdff0]">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000"
              alt="Accessories collection"
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#dcdff0]/95 via-[#dcdff0]/70 to-transparent" />

            <div className="relative flex h-full min-h-[230px] flex-col items-start justify-center p-7 sm:p-9">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-600">
                Complete your look
              </p>

              <h3 className="mt-3 max-w-[210px] text-3xl font-black leading-tight">
                Accessories
                <br />
                That Matter.
              </h3>

              <button
                onClick={() => selectCategory("Accessories")}
                className="mt-5 rounded-full bg-white px-5 py-3 text-[10px] font-bold text-[#192033] shadow-sm transition hover:bg-orange-600 hover:text-white"
              >
                Explore accessories →
              </button>
            </div>
          </div>
        </section>

        {/* PRODUCT COLLECTION */}
        <section
          id="collection"
          className="bg-[#f6f4f0] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-orange-600">
                  Curated for you
                </p>

                <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-5xl">
                  Our Collection
                  <span className="text-orange-600">.</span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {allCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-5 py-3 text-[10px] font-bold transition ${
                      activeCategory === category
                        ? "bg-orange-600 text-white shadow-md shadow-orange-600/20"
                        : "border border-neutral-300 bg-white text-neutral-700 hover:border-orange-500"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-b border-neutral-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-[330px]">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full rounded-full border border-neutral-200 bg-white px-5 py-3 pr-12 text-xs outline-none transition focus:border-orange-500"
                />

                <span className="absolute right-5 top-2.5 text-lg">
                  ⌕
                </span>
              </div>

              <p className="text-[10px] font-semibold text-neutral-500">
                {loading
                  ? "Loading products..."
                  : `${filteredProducts.length} products found`}
              </p>
            </div>

            {loading ? (
              <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[4/4.5] rounded-2xl bg-neutral-200" />
                    <div className="mt-4 h-3 w-3/4 rounded bg-neutral-200" />
                    <div className="mt-3 h-3 w-1/3 rounded bg-neutral-200" />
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

                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-5 text-xs font-bold text-orange-600 underline underline-offset-4"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                {filteredProducts.map((product) => {
                  const hasDiscount =
                    Number(product.oldPrice) > Number(product.price);

                  const discount = hasDiscount
                    ? Math.round(
                        ((Number(product.oldPrice) -
                          Number(product.price)) /
                          Number(product.oldPrice)) *
                          100
                      )
                    : 0;

                  return (
                    <article
                      key={product._id}
                      className="group overflow-hidden rounded-[18px] border border-[#eeeae5] bg-white p-2 shadow-[0_5px_15px_rgba(25,32,51,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(25,32,51,0.10)] sm:p-3"
                    >
                      <div className="relative aspect-[4/4.5] overflow-hidden rounded-[13px] bg-[#f1efec]">
                        <img
                          src={
                            product.image ||
                            "/images/placeholder.jpg"
                          }
                          alt={product.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src =
                              "/images/placeholder.jpg";
                          }}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />

                        {product.badge && (
                          <span className="absolute left-2 top-2 rounded-full bg-orange-600 px-3 py-1.5 text-[8px] font-bold text-white">
                            {product.badge}
                          </span>
                        )}

                        {hasDiscount && (
                          <span className="absolute bottom-2 left-2 rounded-md bg-white px-2 py-1 text-[8px] font-bold text-orange-600">
                            {discount}% OFF
                          </span>
                        )}

                        {Number(product.stock || 0) <= 0 && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                            <span className="rounded-full bg-white px-4 py-2 text-[9px] font-bold">
                              OUT OF STOCK
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="px-1 pb-1 pt-3">
                        <p className="text-[9px] font-semibold uppercase tracking-widest text-neutral-400">
                          {product.category || "Collection"}
                        </p>

                        <h3 className="mt-1 line-clamp-2 min-h-[36px] text-xs font-bold leading-5 text-[#192033] sm:text-sm">
                          {product.name}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="text-sm font-black">
                            ₹
                            {Number(product.price || 0).toLocaleString("en-IN")}
                          </span>

                          {hasDiscount && (
                            <span className="text-[10px] text-neutral-400 line-through">
                              ₹
                              {Number(product.oldPrice).toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleAddToCart(product)}
                          disabled={Number(product.stock || 0) <= 0}
                          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 py-3 text-[10px] font-bold transition hover:border-[#192033] hover:bg-[#192033] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <span>🛒</span>
                          Add to Cart
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* NEWSLETTER VISUAL SECTION */}
        <section className="px-5 py-14">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#192033] px-6 py-12 text-white sm:px-12 lg:px-16">
            <div className="absolute -right-16 -top-28 h-64 w-64 rounded-full border-[35px] border-orange-500/90" />

            <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-orange-400">
                  Stay in the loop
                </p>

                <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                  Stay Updated.
                </h2>

                <p className="mt-3 max-w-sm text-xs leading-6 text-white/60">
                  Get the latest updates on new arrivals,
                  offers and exclusive deals.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Newsletter subscription will be available soon."
                  );
                }}
                className="flex flex-col gap-2 rounded-full bg-white p-2 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-full px-5 py-3 text-xs text-[#192033] outline-none"
                />

                <button
                  type="submit"
                  className="rounded-full bg-orange-600 px-7 py-3 text-xs font-bold text-white transition hover:bg-orange-500"
                >
                  Subscribe →
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      {/* EXISTING FOOTER */}
      <Footer />
    </>
  );
}
