import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { productMeta } from "../utils/seo";
import products from "../data/products";
import { getReviews } from "../data/reviews";
import { useCart } from "../context/CartContext";
import { useRecentlyViewed } from "../context/RecentlyViewedContext";
import { useNotification } from "../context/NotificationContext";
import ImageGallery from "../components/products/ImageGallery";
import SizeSelector from "../components/products/SizeSelector";
import QuantitySelector from "../components/products/QuantitySelector";
import BundleDiscount from "../components/products/BundleDiscount";
import StockBadge from "../components/products/StockBadge";
import RelatedProducts from "../components/products/RelatedProducts";
import Reviews from "../components/reviews/Reviews";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { dispatch } = useCart();
  const { add: addRecent } = useRecentlyViewed();
  const { notify } = useNotification();

  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) addRecent(product.id);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-muted">Product not found.</p>
        <Link to="/products" className="text-accent hover:underline text-sm mt-2 inline-block">
          Back to products
        </Link>
      </div>
    );
  }

  const meta = productMeta(product);
  const reviews = getReviews(product.id);

  const bundleQty = quantity >= 3 ? quantity : 0;
  const effectivePrice = bundleQty ? product.price * 0.9 : product.price;
  const totalPrice = effectivePrice * quantity;

  const outOfStock = product.stock === 0;
  const maxQty = product.stock ?? 99;

  const handleAddToCart = () => {
    if (!size || outOfStock) return;
    if (product.stock !== undefined && quantity > product.stock) {
      notify(`Only ${product.stock} available.`, "error");
      return;
    }
    dispatch({
      type: "ADD_ITEM",
      payload: {
        productId: product.id,
        name: product.name,
        price: effectivePrice,
        originalPrice: product.originalPrice ?? product.price,
        image: product.image,
        size,
        quantity,
      },
    });
    notify("Added to cart!", "success");
  };

  const hasSale = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta property="og:title" content={meta.og.title} />
        <meta property="og:description" content={meta.og.description} />
        <meta property="og:image" content={meta.og.image} />
        <meta property="og:url" content={meta.og.url} />
        <meta property="og:type" content="product" />
        <meta property="product:price:amount" content={String(product.price)} />
        <meta property="product:price:currency" content="USD" />
      </Helmet>

      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link to="/" className="hover:text-brand transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-brand transition-colors">Products</Link>
        <span>/</span>
        <span className="text-brand truncate">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <ImageGallery images={product.images} alt={product.name} />

        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs text-muted uppercase tracking-wider mb-1">
              {product.category}
            </p>
            <h1 className="text-2xl lg:text-3xl font-bold text-brand leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mt-2">
              {Array.from({ length: 5 }, (_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-sm text-muted">{product.rating} ({reviews.length} reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className={`text-2xl font-bold ${hasSale ? "text-accent" : "text-brand"}`}>
              ${product.price.toFixed(2)}
            </span>
            {hasSale && (
              <span className="text-base text-muted line-through">
                ${product.originalPrice!.toFixed(2)}
              </span>
            )}
          </div>

          <StockBadge stock={product.stock} />

          <p className="text-sm text-muted leading-relaxed">
            {product.description}
          </p>

          <SizeSelector sizes={product.sizes} selected={size} onChange={setSize} />

          <div>
            <span className="text-sm font-medium text-brand block mb-3">Quantity</span>
            <QuantitySelector value={quantity} onChange={setQuantity} min={1} max={maxQty} />
          </div>

          <BundleDiscount quantity={quantity} unitPrice={product.price} />

          <div className="pt-2">
            <button
              onClick={handleAddToCart}
              disabled={!size || outOfStock}
              className="w-full bg-brand hover:bg-brand-light disabled:bg-gray-300 text-white py-3.5 rounded-lg text-sm font-semibold transition-colors dark:bg-slate-700 dark:hover:bg-slate-600 dark:disabled:bg-slate-600"
            >
              {outOfStock ? "Out of Stock" : size ? `Add to Cart — $${totalPrice.toFixed(2)}` : "Select a Size"}
            </button>
          </div>
        </div>
      </div>

      <hr className="my-16 border-border" />

      <div className="space-y-16">
        <RelatedProducts current={product} products={products} />
        <Reviews reviews={reviews} />
      </div>
    </div>
  );
}
