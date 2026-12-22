
export default function Footer() {
  return (
    <footer id="footer" className="bg-gray-950 px-5 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">

        <div>
          <h2 className="text-2xl font-black">
            MY<span className="text-orange-500">SHOP.</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-gray-400">
            Discover quality products and make every purchase special.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
            <a href="/">Home</a>
            <a href="#products">Shop</a>
            <a href="#categories">Categories</a>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
        © 2026 MyShop. All rights reserved.
      </div>
    </footer>
  );
}
