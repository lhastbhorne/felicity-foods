import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Heart,
  Package,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import { getShopProducts } from "../../features/shop/services/shopService";
import { useCart } from "../../context/CartContext";

function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, cartCount, cartSubtotal } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedVariationId, setSelectedVariationId] = useState("");

  // Fetch products
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoading(true);
        setLoadError("");

        const fetchedProducts = await getShopProducts();

        if (isMounted) {
          setProducts(fetchedProducts);
        }
      } catch (error) {
        console.error("Unable to load product details:", error);

        if (isMounted) {
          setLoadError(
            "We couldn't load this product right now. Please check your connection and try again.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  // Find current product
  const product = useMemo(
    () => products.find((item) => String(item.id) === String(id)),
    [products, id],
  );

  // Set default variation when product changes
  useEffect(() => {
    if (product) {
      setSelectedVariationId(
        product.displayVariation?.id || product.variations?.[0]?.id || "",
      );

      setQuantity(1);
      setAdded(false);
    }
  }, [product]);

  // Get selected variation
  const selectedVariation =
    product?.variations?.find(
      (variation) => String(variation.id) === String(selectedVariationId),
    ) ||
    product?.displayVariation ||
    product?.variations?.[0];

  // Get related products
  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter(
        (item) => item.category === product.category && item.id !== product.id,
      )
      .slice(0, 4);
  }, [products, product]);

  // Add product to cart
  function handleAddToCart() {
    if (!product || !selectedVariation) return;

    addToCart({
      id: `${product.id}_${selectedVariation.id}`,
      productId: product.id,
      variationId: selectedVariation.id,
      name: product.name,
      variationName: selectedVariation.name,
      description: selectedVariation.description || product.description,
      price: Number(selectedVariation.price),
      image: selectedVariation.image,
      unit: selectedVariation.size || "",
      category: product.category,
      quantity,
    });

    setAdded(true);
  }

  // Loading state
  if (loading) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#FAF9F5] px-5 text-center">
        <LoaderCircle size={36} className="animate-spin text-[#245B3E]" />

        <p className="mt-4 text-sm font-medium text-gray-500">
          Loading product details...
        </p>
      </main>
    );
  }

  // Error state
  if (loadError) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-[#FAF9F5] px-5">
        <div className="max-w-md text-center">
          <Package size={36} className="mx-auto text-[#245B3E]" />

          <h1 className="mt-5 text-2xl font-bold text-[#123D2B]">
            Unable to load product
          </h1>

          <p className="mt-3 leading-7 text-gray-500">{loadError}</p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#123D2B] px-6 py-3 text-sm font-semibold !text-white transition hover:bg-[#245B3E]"
          >
            <RefreshCw size={16} className="text-white" />
            <span className="text-white">Try Again</span>
          </button>
        </div>
      </main>
    );
  }

  // Product not found
  if (!product || !selectedVariation) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-[#FAF9F5] px-5">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#123D2B]/10">
            <Package size={34} className="text-[#123D2B]" />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-[#123D2B]">
            Product not found
          </h1>

          <p className="mt-3 leading-7 text-gray-500">
            Sorry, we couldn't find the product you're looking for. It may have
            been removed or is no longer available.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#123D2B] px-7 py-3 font-semibold !text-white transition hover:bg-[#245B3E]"
          >
            <ArrowLeft size={17} className="text-white" />
            <span className="text-white">Back to Shop</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F5] pb-24">
      {/* Breadcrumb and Cart */}
      <div className="mx-auto max-w-7xl px-5 pt-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm">
            <Link to="/" className="transition hover:text-[#245B3E]">
              Home
            </Link>

            <span>/</span>

            <Link to="/shop" className="transition hover:text-[#245B3E]">
              Shop
            </Link>

            <span>/</span>

            <span className="font-medium text-[#123D2B]">{product.name}</span>
          </div>

          <Link
            to="/cart"
            style={{ color: "#FFFFFF" }}
            className="flex items-center justify-between gap-3 rounded-2xl bg-[#123D2B] px-4 py-3 !text-white shadow-lg transition hover:bg-[#245B3E] sm:px-5 sm:py-4"
          >
            <div className="flex items-center gap-2">
              <ShoppingCart size={18} style={{ color: "#FFFFFF" }} />

              <span
                className="text-xs font-bold sm:text-sm"
                style={{ color: "#FFFFFF" }}
              >
                Cart ({cartCount})
              </span>
            </div>

            <ArrowRight size={16} style={{ color: "#FFFFFF" }} />
          </Link>
        </div>
      </div>

      {/* Product Details */}
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-[#F0EEE5]">
              <motion.img
                key={selectedVariation.image}
                src={selectedVariation.image}
                alt={product.name}
                className="aspect-square w-full object-cover"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
              />

              {product.featured && (
                <span className="absolute left-5 top-5 rounded-full bg-[#E8B85C] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#123D2B]">
                  Customer Favourite
                </span>
              )}
            </div>

            <div className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-right-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#123D2B]/10">
                <Heart size={21} className="text-[#245B3E]" />
              </div>

              <div>
                <p className="text-sm font-bold text-[#123D2B]">
                  Everyday essentials
                </p>

                <p className="mt-1 text-xs text-gray-500">Selected with care</p>
              </div>
            </div>
          </motion.div>

          {/* Product Information */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: "easeOut",
            }}
            className="pt-5 lg:pt-0"
          >
            <span className="inline-flex rounded-full bg-[#245B3E]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#245B3E]">
              {product.category}
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#123D2B] sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-3xl font-bold text-[#245B3E]">
              {formatPrice(selectedVariation.price)}
            </p>

            {selectedVariation.size && (
              <p className="mt-1 text-sm text-gray-500">
                Per {selectedVariation.size}
              </p>
            )}

            <div className="my-8 h-px bg-[#123D2B]/10" />

            {/* Product Variations */}
            {product.variations?.length > 1 && (
              <div className="mb-8">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-[#123D2B]">
                  Choose an option
                </h2>

                <div className="flex flex-wrap gap-3">
                  {product.variations.map((variation) => {
                    const isSelected =
                      String(selectedVariationId) === String(variation.id);

                    return (
                      <button
                        key={variation.id}
                        type="button"
                        onClick={() => {
                          setSelectedVariationId(variation.id);
                          setAdded(false);
                        }}
                        className={`rounded-xl border px-4 py-3 text-left transition ${
                          isSelected
                            ? "border-[#123D2B] bg-[#123D2B] !text-white"
                            : "border-[#123D2B]/15 bg-white text-[#123D2B] hover:border-[#245B3E]"
                        }`}
                      >
                        <span
                          className={`block text-sm font-semibold ${
                            isSelected ? "text-white" : "text-[#123D2B]"
                          }`}
                        >
                          {variation.name}
                        </span>

                        {variation.size && (
                          <span
                            className={`mt-1 block text-xs ${
                              isSelected ? "text-white/70" : "text-gray-500"
                            }`}
                          >
                            {variation.size}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Product Description */}
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#123D2B]">
              Product Description
            </h2>

            <p className="mt-4 text-base leading-8 text-gray-600">
              {selectedVariation.description || product.description}
            </p>

            {/* Quantity */}
            <div className="mt-9">
              <p className="mb-4 text-sm font-bold text-[#123D2B]">
                Select Quantity
              </p>

              <div className="inline-flex items-center overflow-hidden rounded-full border border-[#123D2B]/15 bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-12 items-center justify-center text-[#123D2B] transition hover:bg-[#F0EEE5] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-12 text-center font-bold text-[#123D2B]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  aria-label="Increase quantity"
                  className="flex h-12 w-12 items-center justify-center text-[#123D2B] transition hover:bg-[#F0EEE5]"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                style={{ color: "#FFFFFF" }}
                className="group inline-flex flex-1 items-center justify-center gap-3 rounded-full bg-[#123D2B] px-7 py-4 text-sm font-bold !text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#245B3E] hover:shadow-xl"
              >
                <ShoppingCart size={19} style={{ color: "#FFFFFF" }} />

                <span style={{ color: "#FFFFFF" }}>Add {quantity} to Cart</span>

                <ArrowRight
                  size={18}
                  style={{ color: "#FFFFFF" }}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full border border-[#123D2B]/20 px-7 py-4 text-sm font-semibold text-[#123D2B] transition hover:bg-[#F0EEE5]"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Add Confirmation */}
            <AnimatePresence>
              {added && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                    height: 0,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    height: "auto",
                  }}
                  exit={{
                    opacity: 0,
                    y: 10,
                    height: 0,
                  }}
                  className="mt-5 flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-[#245B3E]/20 bg-[#245B3E]/5 p-4"
                >
                  <div className="flex items-center gap-3 text-sm font-semibold text-[#245B3E]">
                    <Check size={19} />
                    Added to your shopping cart.
                  </div>

                  <Link
                    to="/cart"
                    className="shrink-0 text-sm font-bold text-[#123D2B] underline underline-offset-4"
                  >
                    View Cart
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Shopping Benefits */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#123D2B]/10 pt-7">
              <div className="flex items-start gap-3">
                <ShieldCheck size={21} className="shrink-0 text-[#245B3E]" />

                <div>
                  <p className="text-sm font-bold text-[#123D2B]">
                    Customer Care
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Support when you need it.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck size={21} className="shrink-0 text-[#245B3E]" />

                <div>
                  <p className="text-sm font-bold text-[#123D2B]">
                    Delivery Options
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Subject to your location.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#F0EEE5] py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#245B3E]">
                  More to explore
                </span>

                <h2 className="mt-3 text-3xl font-semibold text-[#123D2B] sm:text-4xl">
                  You may also like
                </h2>
              </div>

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#245B3E] transition hover:gap-3"
              >
                Explore the shop
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {relatedProducts.map((item, index) => {
                const variation = item.displayVariation || item.variations?.[0];

                if (!variation) return null;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.5,
                    }}
                    whileHover={{ y: -6 }}
                    className="group overflow-hidden rounded-2xl bg-white shadow-sm"
                  >
                    <Link to={`/product/${item.id}`}>
                      <div className="overflow-hidden bg-[#E9E6DC]">
                        <img
                          src={variation.image}
                          alt={item.name}
                          loading="lazy"
                          className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>

                      <div className="p-4">
                        <p className="text-xs text-gray-500">{item.category}</p>

                        <h3 className="mt-2 font-bold text-[#123D2B]">
                          {item.name}
                        </h3>

                        <p className="mt-3 font-bold text-[#245B3E]">
                          {formatPrice(variation.price)}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Floating Cart Summary */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg"
          >
            <Link
              to="/cart"
              style={{ color: "#FFFFFF" }}
              className="flex items-center justify-between gap-3 rounded-2xl bg-[#123D2B] px-5 py-4 !text-white shadow-2xl transition hover:bg-[#245B3E]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <ShoppingCart size={19} style={{ color: "#FFFFFF" }} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold" style={{ color: "#FFFFFF" }}>
                    View Cart ({cartCount})
                  </p>

                  <p
                    className="text-xs"
                    style={{
                      color: "#FFFFFF",
                      opacity: 0.85,
                    }}
                  >
                    Review your selected products
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span
                  className="text-sm font-bold"
                  style={{ color: "#FFFFFF" }}
                >
                  {formatPrice(cartSubtotal)}
                </span>

                <ArrowRight size={18} style={{ color: "#FFFFFF" }} />
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default ProductDetails;
