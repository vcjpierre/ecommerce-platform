import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    image: "https://picsum.photos/seed/hero1/1600/800",
    tag: "New Collection",
    title: "Elevate Your\nEveryday Style",
    subtitle: "Discover curated essentials designed for comfort, quality, and timeless appeal.",
  },
  {
    image: "https://picsum.photos/seed/hero2/1600/800",
    tag: "Summer Essentials",
    title: "Light Layers\nfor Warm Days",
    subtitle: "Breathable fabrics and effortless silhouettes for the season ahead.",
  },
  {
    image: "https://picsum.photos/seed/hero3/1600/800",
    tag: "Premium Selection",
    title: "Crafted for\nLasting Quality",
    subtitle: "Every piece is thoughtfully made to become a staple in your wardrobe.",
  },
  {
    image: "https://picsum.photos/seed/hero4/1600/800",
    tag: "Limited Drop",
    title: "Exclusive Pieces\nJust Arrived",
    subtitle: "Shop limited-edition styles before they sell out.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  return (
    <section
      className="relative h-[70vh] min-h-[500px] lg:min-h-[600px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/30" />
        </div>
      ))}

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <span
            className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-4 animate-fade-in"
            key={`tag-${current}`}
          >
            {slides[current].tag}
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight whitespace-pre-line animate-fade-in"
            key={`title-${current}`}
          >
            {slides[current].title}
          </h1>
          <p
            className="mt-4 text-lg text-white/70 leading-relaxed max-w-lg animate-fade-in"
            key={`sub-${current}`}
          >
            {slides[current].subtitle}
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

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-white w-6"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </section>
  );
}
