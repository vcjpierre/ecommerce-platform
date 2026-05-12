export default function Hero() {
  return (
    <section className="relative bg-brand overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand-light to-brand opacity-90" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 lg:py-40">
        <div className="max-w-2xl">
          <span className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-4">
            New Collection
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Elevate Your
            <br />
            Everyday Style
          </h1>
          <p className="mt-4 text-lg text-white/70 leading-relaxed max-w-lg">
            Discover curated essentials designed for comfort, quality, and timeless appeal.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/products"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
            >
              Shop Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/products"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Explore Sale
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
