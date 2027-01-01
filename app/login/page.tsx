
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch("/api/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                setError(data.message || "Login failed. Please try again.");
                return;
            }

            router.push("/");
            router.refresh();
        } catch (err) {
            console.error("Login error:", err);
            setError("Unable to connect. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-[#f5f4f0] p-3 sm:p-5 lg:p-8">
            <div className="mx-auto grid min-h-[calc(100vh-24px)] max-w-[1440px] overflow-hidden rounded-2xl bg-white shadow-xl sm:min-h-[calc(100vh-40px)] lg:grid-cols-2">

                {/* LEFT VISUAL PANEL */}
                <section className="relative hidden min-h-[650px] overflow-hidden bg-[#171717] lg:block">

                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600"
                        alt="Modern shopping collection"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                    <Link
                        href="/"
                        className="absolute left-12 top-10 z-10 text-2xl font-black tracking-tight text-white"
                    >
                        MY<span className="text-orange-400">SHOP.</span>
                    </Link>

                    <div className="absolute bottom-14 left-12 right-12 z-10 text-white">
                        <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">
                            <span className="h-px w-8 bg-orange-400" />
                            Your style. Your choice.
                        </span>

                        <h1 className="mt-6 max-w-lg text-5xl font-black leading-[1.08] tracking-tight xl:text-6xl">
                            Shopping made
                            <br />
                            simple.
                            <br />
                            <span className="text-orange-400">
                                Living made better.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
                            Sign in to discover your favourites, manage your
                            orders and enjoy a seamless shopping experience.
                        </p>

                        <div className="mt-10 flex items-center gap-3">
                            <span className="h-1.5 w-8 rounded-full bg-orange-400" />
                            <span className="h-1.5 w-2 rounded-full bg-white/50" />
                            <span className="h-1.5 w-2 rounded-full bg-white/50" />
                        </div>
                    </div>
                </section>

                {/* RIGHT LOGIN PANEL */}
                <section className="flex min-h-[650px] flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 xl:px-24">

                    {/* Mobile Logo */}
                    <div className="mb-14 lg:hidden">
                        <Link
                            href="/"
                            className="text-2xl font-black tracking-tight text-neutral-950"
                        >
                            MY<span className="text-orange-600">SHOP.</span>
                        </Link>
                    </div>

                    <div className="mx-auto w-full max-w-[420px]">

                        <div className="mb-10">
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
                                Welcome back
                            </p>

                            <h2 className="mt-4 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
                                Sign in<span className="text-orange-500">.</span>
                            </h2>

                            <p className="mt-4 text-sm leading-6 text-neutral-500">
                                Enter your details to access your account.
                            </p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2.5 block text-xs font-bold text-neutral-800"
                                >
                                    Email address
                                </label>

                                <div className="relative">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                                        ✉
                                    </span>

                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="h-14 w-full rounded-lg border border-neutral-200 bg-[#fafafa] pl-12 pr-4 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <div className="mb-2.5 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="text-xs font-bold text-neutral-800"
                                    >
                                        Password
                                    </label>

                                    <Link
                                        href="/forgot-password"
                                        className="text-xs font-semibold text-orange-600 transition hover:text-orange-700"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <div className="relative">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                                        ♙
                                    </span>

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="h-14 w-full rounded-lg border border-neutral-200 bg-[#fafafa] pl-12 pr-14 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-neutral-500 hover:text-orange-600"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <div
                                    role="alert"
                                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                                >
                                    {error}
                                </div>
                            )}

                            {/* Login Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-neutral-950 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Sign in to your account
                                        <span className="text-lg">→</span>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="my-9 flex items-center gap-4">
                            <div className="h-px flex-1 bg-neutral-200" />
                            <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                                New here?
                            </span>
                            <div className="h-px flex-1 bg-neutral-200" />
                        </div>

                        {/* Signup */}
                        <p className="text-center text-sm text-neutral-500">
                            Don't have an account?{" "}
                            <Link
                                href="/signup"
                                className="font-bold text-orange-600 transition hover:text-orange-700"
                            >
                                Create an account
                            </Link>
                        </p>

                        <div className="mt-12 border-t border-neutral-100 pt-6 text-center">
                            <Link
                                href="/"
                                className="text-xs font-semibold text-neutral-500 transition hover:text-neutral-900"
                            >
                                ← Back to shopping
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
