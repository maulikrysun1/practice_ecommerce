
"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Header({
    cart = [],
    cartCount = 0,
    onUpdateQuantity,
    onRemove,
}) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [userLoading, setUserLoading] = useState(true);

    const pathname = usePathname();

    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch("/api/users/me", {
                    cache: "no-store"
                });

                const data = await response.json();
                setUser(response.ok && data.success ? data.user : null);
            } catch (error) {
                console.error("User Fetch Error:", error);
                setUser(null);
            } finally {
                setUserLoading(false);
            }
        }

        fetchUser();
    }, [pathname]);

    async function handleLogout() {
        try {
            const response = await fetch("/api/users/logout", {
                method: "POST"
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setUser(null);
                setAccountOpen(false);
                window.location.href = "/";
            } else {
                alert(data.message || "Logout failed");
            }
        } catch (error) {
            console.error("Logout Error:", error);
            alert("Something went wrong during logout");
        }
    }

    const cartTotal = cart.reduce(
        (total, item) =>
            total + Number(item.price || 0) * Number(item.quantity || 0),
        0
    );

    return (
        <>
            {/* Announcement Bar */}
            <div className="bg-neutral-950 px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.18em] text-white">
                FREE SHIPPING ON ORDERS ABOVE ₹999
            </div>

            <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">

                {/* Main Header */}
                <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">

                    {/* Mobile Menu */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="text-2xl text-neutral-800 md:hidden"
                        aria-label="Toggle navigation"
                    >
                        ☰
                    </button>

                    {/* Logo */}
                    <a
                        href="/"
                        className="shrink-0 text-[25px] font-black tracking-[-1.5px] text-neutral-950"
                    >
                        MY<span className="text-orange-600">SHOP.</span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-9 md:flex">
                        {[
                            ["Home", "/"],
                            ["Shop", "/#products"],
                            ["Categories", "/#categories"],
                            ["Contact", "/#footer"],
                        ].map(([label, href]) => (
                            <a
                                key={label}
                                href={href}
                                className="text-[13px] font-semibold text-neutral-600 transition hover:text-orange-600"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>

                    {/* Header Actions */}
                    <div className="flex items-center gap-2 sm:gap-4">

                        {/* Search */}
                        <div className="relative flex items-center">
                            {searchOpen && (
                                <input
                                    type="text"
                                    autoFocus
                                    placeholder="Search products..."
                                    className="absolute right-11 top-1/2 w-44 -translate-y-1/2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-xs outline-none focus:border-orange-500 sm:w-56"
                                />
                            )}

                            <button
                                type="button"
                                onClick={() => setSearchOpen(!searchOpen)}
                                className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-neutral-700 transition hover:bg-neutral-100 hover:text-orange-600"
                                aria-label="Search"
                            >
                                {searchOpen ? "✕" : "⌕"}
                            </button>
                        </div>

                        {/* Account */}
                        <div className="relative">
                            {userLoading ? (
                                <div className="h-9 w-9 animate-pulse rounded-full bg-neutral-100" />
                            ) : user ? (
                                <button
                                    type="button"
                                    onClick={() => setAccountOpen(!accountOpen)}
                                    className="flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-2 transition hover:bg-neutral-100"
                                >
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                                        {user.username?.charAt(0).toUpperCase()}
                                    </span>

                                    <span className="hidden text-left sm:block">
                                        <span className="block max-w-28 truncate text-xs font-bold text-neutral-900">
                                            {user.username}
                                        </span>
                                        <span className="text-[10px] text-neutral-500">
                                            My Account
                                        </span>
                                    </span>

                                    <span className="hidden text-xs text-neutral-500 sm:inline">
                                        ▼
                                    </span>
                                </button>
                            ) : (
                                <a
                                    href="/login"
                                    className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100 hover:text-orange-600"
                                >
                                    <span className="text-xl">♙</span>
                                    <span className="hidden sm:inline">Login</span>
                                </a>
                            )}

                            {/* Account Dropdown */}
                            {accountOpen && user && (
                                <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl">

                                    <div className="border-b border-neutral-100 bg-neutral-50 p-4">
                                        <p className="text-sm font-bold text-neutral-900">
                                            {user.username}
                                        </p>
                                        <p className="mt-1 break-all text-xs text-neutral-500">
                                            {user.email}
                                        </p>
                                    </div>

                                    <div className="p-2">
                                        <a
                                            href="/account"
                                            className="block rounded-lg px-3 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50"
                                        >
                                            My Account
                                        </a>

                                        <a
                                            href="/orders"
                                            className="block rounded-lg px-3 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50"
                                        >
                                            My Orders
                                        </a>

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="mt-1 w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                                        >
                                            ↗ Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Wishlist */}
                        <button
                            type="button"
                            className="hidden h-10 w-10 items-center justify-center rounded-full text-xl text-neutral-700 transition hover:bg-neutral-100 hover:text-orange-600 sm:flex"
                            aria-label="Wishlist"
                        >
                            ♡
                        </button>

                        {/* Cart */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setCartOpen(!cartOpen)}
                                className="relative flex h-10 items-center gap-2 rounded-full bg-neutral-950 px-3.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                                aria-expanded={cartOpen}
                                aria-label="Shopping cart"
                            >
                                <span className="text-lg">🛍</span>
                                <span className="hidden sm:inline">Cart</span>

                                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                                    {cartCount}
                                </span>
                            </button>

                            {/* Cart Dropdown */}
                            {cartOpen && (
                                <div className="absolute right-0 top-full z-50 mt-3 w-80 max-w-[90vw] rounded-xl border border-neutral-200 bg-white p-4 shadow-xl">

                                    <div className="mb-4 flex items-center justify-between">
                                        <h3 className="text-base font-bold text-neutral-900">
                                            Shopping Cart
                                        </h3>
                                        <span className="text-xs text-neutral-500">
                                            {cartCount} items
                                        </span>
                                    </div>

                                    {cart.length === 0 ? (
                                        <div className="py-8 text-center">
                                            <div className="mb-2 text-3xl">🛍</div>
                                            <p className="text-sm font-semibold text-neutral-700">
                                                Your cart is empty
                                            </p>
                                            <p className="mt-1 text-xs text-neutral-400">
                                                Add products to get started.
                                            </p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="max-h-80 space-y-4 overflow-y-auto">
                                                {cart.map((item) => (
                                                    <div
                                                        key={item._id}
                                                        className="flex gap-3 border-b border-neutral-100 pb-4"
                                                    >
                                                        <img
                                                            src={item.image || "/images/placeholder.jpg"}
                                                            alt={item.name || "Product"}
                                                            onError={(event) => {
                                                                event.currentTarget.onerror = null;
                                                                event.currentTarget.src = "/images/placeholder.jpg";
                                                            }}
                                                            className="h-16 w-16 rounded-lg bg-neutral-100 object-cover"
                                                        />

                                                        <div className="min-w-0 flex-1">
                                                            <h4 className="truncate text-sm font-semibold text-neutral-900">
                                                                {item.name}
                                                            </h4>

                                                            <p className="mt-1 text-sm text-neutral-500">
                                                                ₹{Number(item.price || 0).toLocaleString("en-IN")}
                                                            </p>

                                                            <div className="mt-2 flex items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => onUpdateQuantity(item._id, -1)}
                                                                    disabled={item.quantity <= 1}
                                                                    className="h-7 w-7 rounded border border-neutral-200 disabled:opacity-40"
                                                                >
                                                                    −
                                                                </button>

                                                                <span className="min-w-5 text-center text-sm font-semibold">
                                                                    {item.quantity}
                                                                </span>

                                                                <button
                                                                    type="button"
                                                                    onClick={() => onUpdateQuantity(item._id, 1)}
                                                                    disabled={item.quantity >= Number(item.stock || 0)}
                                                                    className="h-7 w-7 rounded border border-neutral-200 disabled:opacity-40"
                                                                >
                                                                    +
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    onClick={() => onRemove(item._id)}
                                                                    className="ml-auto text-xs font-semibold text-red-500 hover:text-red-700"
                                                                >
                                                                    Remove
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mt-4 border-t border-neutral-200 pt-4">
                                                <div className="flex justify-between text-sm font-bold text-neutral-900">
                                                    <span>Subtotal</span>
                                                    <span>
                                                        ₹{cartTotal.toLocaleString("en-IN")}
                                                    </span>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => setCartOpen(false)}
                                                    className="mt-4 w-full rounded-full bg-neutral-950 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                                                >
                                                    Continue Shopping
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <nav className="border-t border-neutral-100 bg-white px-6 py-5 md:hidden">
                        <div className="flex flex-col gap-5 text-sm font-semibold text-neutral-700">
                            <a href="/" onClick={() => setMenuOpen(false)}>
                                Home
                            </a>
                            <a href="/#products" onClick={() => setMenuOpen(false)}>
                                Shop
                            </a>
                            <a href="/#categories" onClick={() => setMenuOpen(false)}>
                                Categories
                            </a>
                            <a href="/#footer" onClick={() => setMenuOpen(false)}>
                                Contact
                            </a>

                            {!userLoading && !user && (
                                <a
                                    href="/signup"
                                    onClick={() => setMenuOpen(false)}
                                    className="font-bold text-orange-600"
                                >
                                    Create Account
                                </a>
                            )}

                            {user && (
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="text-left font-bold text-red-600"
                                >
                                    Logout
                                </button>
                            )}
                        </div>
                    </nav>
                )}
            </header>
        </>
    );
}
