
export default function Hero() {
  return (
    <section className="bg-[#f5f2ed]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8">

        <div>
          <span className="mb-5 inline-block rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-600">
            New Season Collection
          </span>

          <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight text-gray-900 md:text-6xl">
            Style that speaks. <span className="text-orange-600">Quality that lasts.</span>
          </h1>

          <p className="mt-6 max-w-md leading-7 text-gray-600">
            Discover products designed for your everyday lifestyle.
            Find your favourites at prices you'll love.
          </p>

          <a
            href="#products"
            className="mt-8 inline-block rounded-full bg-gray-900 px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Explore Collection →
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Fashion shopping collection"
            className="h-[360px] w-full object-cover md:h-[480px]"
          />
        </div>

      </div>
    </section>
  );
}
