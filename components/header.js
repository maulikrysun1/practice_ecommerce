
"use client";

import { useState } from "react";

export default function Header({ cartCount = 0 }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <>
            {/* Announcement Bar */}
            <div className="bg-black px-4 py-2 text-center text-xs tracking-wide text-white">
                <marquee>FREE SHIPPING ON ORDERS ABOVE ₹999</marquee>
            </div>

            <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">

                {/* Main Header */}
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 lg:px-8">

                    {/* Mobile Menu */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="text-2xl text-gray-900 md:hidden"
                        aria-label="Toggle navigation"
                    >
                        ☰
                    </button>

                    {/* Logo */}
                    <a href="/" className="text-2xl font-black tracking-tight text-gray-950">
                        MY<span className="text-orange-600">SHOP.</span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-8 text-sm font-semibold text-gray-700 md:flex">
                        <a href="/" className="transition hover:text-orange-600">
                            Home
                        </a>

                        <a href="#products" className="transition hover:text-orange-600">
                            Shop
                        </a>

                        <a href="#categories" className="transition hover:text-orange-600">
                            Categories
                        </a>

                        <a href="#footer" className="transition hover:text-orange-600">
                            Contact
                        </a>
                    </nav>

                    {/* Header Actions */}
                    <div className="flex items-center gap-4">

                        {/* Search */}

                        {/* Search Toggle */}
                        <div className="flex items-center gap-2">
                            {searchOpen && (
                                <input
                                    type="text"
                                    autoFocus
                                    placeholder="Search products..."
                                    className="w-36 rounded-full border border-gray-200 px-4 py-2 text-sm outline-none focus:border-orange-500 sm:w-48"
                                />
                            )}

                            <button
                                onClick={() => setSearchOpen((prev) => !prev)}
                                className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-gray-800 transition hover:bg-gray-100 hover:text-orange-600"
                                aria-label={searchOpen ? "Close search" : "Open search"}
                            >
                                {searchOpen ? "✕" : "⌕"}
                            </button>
                        </div>
                        {/* Account */}
                        <button
                            className="hidden text-xl text-gray-800 hover:text-orange-600 sm:block"
                            aria-label="Account"
                        >
                            ♙
                        </button>

                        {/* Wishlist */}
                        <button
                            className="hidden text-xl text-gray-800 hover:text-orange-600 sm:block"
                            aria-label="Wishlist"
                        >
                            ♡
                        </button>

                        {/* Cart */}
                        <a
                            href="/cart"
                            className="relative flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-orange-600"
                        >
                            <span className="text-xl">🛍</span>
                            <span className="hidden sm:inline">Cart</span>

                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-600 px-1 text-xs text-white">
                                {cartCount}
                            </span>
                        </a>

                    </div>
                </div>



                {/* Mobile Navigation */}
                {menuOpen && (
                    <nav className="border-t border-gray-100 bg-white px-5 py-5 md:hidden">
                        <div className="flex flex-col gap-5 text-sm font-semibold text-gray-800">
                            <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
                            <a href="#products" onClick={() => setMenuOpen(false)}>Shop</a>
                            <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
                            <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
                        </div>
                    </nav>
                )}

            </header >
        </>
    );
}
