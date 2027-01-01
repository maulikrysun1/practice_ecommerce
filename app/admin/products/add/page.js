
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProductPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    oldPrice: "",
    stock: "",
    rating: "0",
    badge: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WebP images are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.category.trim() ||
        form.price === "" || form.stock === "") {
      setError("Please fill all required fields.");
      return;
    }

    if (
      Number(form.price) < 0 ||
      Number(form.oldPrice || 0) < 0 ||
      Number(form.stock) < 0
    ) {
      setError("Price and stock cannot be negative.");
      return;
    }

    if (Number(form.rating) < 0 || Number(form.rating) > 5) {
      setError("Rating must be between 0 and 5.");
      return;
    }

    if (!image) {
      setError("Please upload a product image.");
      return;
    }

    setLoading(true);

    try {
      // STEP 1: Upload image to Cloudinary
      const imageData = new FormData();
      imageData.append("image", image);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: imageData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadResult.success) {
        throw new Error(
          uploadResult.message || "Image upload failed."
        );
      }

      // STEP 2: Prepare product data
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        category: form.category.trim(),
        price: Number(form.price),
        oldPrice: Number(form.oldPrice || 0),
        stock: Number(form.stock),
        rating: Number(form.rating || 0),
        badge: form.badge.trim(),
        image: uploadResult.imageUrl,
      };

      // STEP 3: Save product in MongoDB
      const response = await fetch("/api/product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to add product."
        );
      }

      router.push("/admin/products");

    } catch (err) {
      console.error("Add Product Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7f5] p-6 md:p-8">
      <div className="mx-auto max-w-5xl">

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

          <span className="text-gray-400">/</span>

          <span className="font-medium text-[#20251f]">
            Add Product
          </span>
        </nav>

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-[#20251f]">
            Add New Product
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Add product details and upload an image from your computer.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">

            <h2 className="mb-6 text-base font-semibold text-[#20251f]">
              Product Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Name *
                </label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Category *
                </label>
                <input
                  required
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Enter category"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write product description"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Selling Price *
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Old Price
                </label>
                <input
                  type="number"
                  min="0"
                  name="oldPrice"
                  value={form.oldPrice}
                  onChange={handleChange}
                  placeholder="0.00"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Stock Quantity *
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="Enter stock quantity"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Rating
                </label>
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Badge
                </label>
                <input
                  name="badge"
                  value={form.badge}
                  onChange={handleChange}
                  placeholder="e.g. New, Bestseller, Sale"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#20251f]"
                />
              </div>

            </div>

            {/* Image Upload */}
            <div className="mt-8 border-t border-gray-100 pt-7">
              <h2 className="mb-4 text-base font-semibold text-[#20251f]">
                Product Image *
              </h2>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />

              {preview ? (
                <div className="flex flex-wrap items-start gap-5">
                  <img
                    src={preview}
                    alt="Product preview"
                    className="h-40 w-40 rounded-lg border border-gray-200 object-cover"
                  />

                  <div className="flex flex-col gap-3">
                    <p className="text-sm font-medium text-gray-700">
                      {image?.name}
                    </p>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
                    >
                      Change Image
                    </button>

                    <button
                      type="button"
                      onClick={removeImage}
                      className="text-left text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Remove Image
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-6 py-12 transition hover:border-[#20251f] hover:bg-gray-50"
                >
                  <span className="mb-3 text-3xl text-gray-400">↑</span>
                  <span className="text-sm font-semibold text-[#20251f]">
                    Browse from computer
                  </span>
                  <span className="mt-1 text-xs text-gray-500">
                    PNG, JPG, WEBP · Maximum 5MB
                  </span>
                </button>
              )}
            </div>

            {error && (
              <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Actions */}
            <div className="mt-8 flex justify-end gap-3 border-t border-gray-100 pt-6">
              <button
                type="button"
                onClick={() => router.push("/admin/products")}
                disabled={loading}
                className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-[#20251f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Product"}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
