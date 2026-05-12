import products, { categoriesList } from "../data/products";
import Hero from "../components/home/Hero";
import CategorySection from "../components/home/CategorySection";
import RecentlyViewed from "../components/products/RecentlyViewed";

export default function Home() {
  const topCategories = categoriesList.slice(0, 4);

  return (
    <>
      <Hero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {topCategories.map((cat) => (
          <CategorySection
            key={cat}
            title={cat}
            products={products.filter((p) => p.category === cat)}
          />
        ))}

        <RecentlyViewed />

        <section className="bg-surface rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-brand tracking-tight">
            Join Our Newsletter
          </h2>
          <p className="mt-3 text-muted max-w-md mx-auto">
            Get 10% off your first order and be the first to know about new drops.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            <button
              type="submit"
              className="bg-brand hover:bg-brand-light text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600"
            >
              Subscribe
            </button>
          </form>
        </section>
      </div>
    </>
  );
}
