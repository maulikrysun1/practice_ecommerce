
export default function ProductCard({ product, onAdd }) {
    return (
        <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl">

            <div className="relative overflow-hidden bg-gray-100">
                <img
                    src={product.image || "/images/placeholder.jpg"}
                    alt={product.name || "Product"}
                    onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "/images/placeholder.jpg";
                    }}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {product.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-gray-900">
                        {product.badge}
                    </span>
                )}
            </div>

            <div className="p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    {product.category}
                </p>

                <h3 className="mt-2 font-bold text-gray-900">
                    {product.name}
                </h3>

                <p className="mt-2 text-sm text-amber-500">
                    ★ {product.rating || 0}
                </p>

                <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-black text-gray-900">
                        ₹{Number(product.price || 0).toLocaleString("en-IN")}
                    </span>

                    {Number(product.oldPrice) > 0 && (
                        <span className="text-sm text-gray-400 line-through">
                            ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                        </span>
                    )}
                </div>

                <button
                    onClick={() => onAdd(product)}
                    className="mt-4 w-full rounded-full bg-gray-900 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                    Add to Cart
                </button>
            </div>

        </div>
    );
}
