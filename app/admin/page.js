
"use client";

import Link from "next/link";

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">

      {/* Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your e-commerce store.
          </p>
        </div>

        <Link
          href="/"
          className="rounded-full bg-gray-900 px-6 py-3 text-center text-sm font-bold text-white hover:bg-orange-600"
        >
          Visit Website
        </Link>
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Products</p>
          <h2 className="mt-3 text-3xl font-black text-gray-900">Manage</h2>
          <Link
            href="/admin/products"
            className="mt-5 inline-block text-sm font-bold text-orange-600"
          >
            View Products →
          </Link>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Orders</p>
          <h2 className="mt-3 text-3xl font-black text-gray-900">Manage</h2>
          <p className="mt-5 text-sm text-gray-400">
            Order management coming soon.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Customers</p>
          <h2 className="mt-3 text-3xl font-black text-gray-900">Manage</h2>
          <p className="mt-5 text-sm text-gray-400">
            Customer management coming soon.
          </p>
        </div>

      </div>

    </main>
  );
}
