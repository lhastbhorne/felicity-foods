import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ShoppingCart,
  ArrowRight,
  SlidersHorizontal,
  X,
  PackageSearch,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import ProductCard from "../../features/shop/components/ProductCard";
import { getShopProducts } from "../../features/shop/services/shopService";
import { useCart } from "../../context/CartContext";

const REMINDER_DELAY = 10 * 60 * 1000;
const REMINDER_DURATION = 10 * 1000;

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [showFloatingCart, setShowFloatingCart] = useState(false);

  const { cartCount, cartSubtotal, syncWithProducts } = useCart();

  const hasCartItems = cartCount > 0;

  // Load products from Firebase.
  async function loadProducts() {
    try {
      setLoading(true);
      setLoadError("");

      const fetchedProducts = await getShopProducts();

      // Always display the products, even if cart sync is unavailable.
      setProducts(fetchedProducts);

      // Synchronise the cart only if the function exists.
      if (typeof syncWithProducts === "function") {
        try {
          syncWithProducts(fetchedProducts);
        } catch (syncError) {
          console.error("Unable to synchronise cart:", syncError);
        }
      }
    } catch (error) {
      console.error("Unable to load shop products:", error);

      setLoadError(
        "We couldn't load our products right now. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  // Floating cart reminder.
  useEffect(() => {
    if (!hasCartItems) {
      setShowFloatingCart(false);
      return;
    }

    let showTimeout;
    let hideTimeout;
    let nextCycleTimeout;

    function startReminderCycle() {
      showTimeout = window.setTimeout(() => {
        setShowFloatingCart(true);

        hideTimeout = window.setTimeout(() => {
          setShowFloatingCart(false);

          nextCycleTimeout = window.setTimeout(
            startReminderCycle,
            REMINDER_DELAY,
          );
        }, REMINDER_DURATION);
      }, REMINDER_DELAY);
    }

    startReminderCycle();

    return () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(hideTimeout);
      window.clearTimeout(nextCycleTimeout);
    };
  }, [hasCartItems]);

  // Build categories from products.
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(products.map((product) => product.category).filter(Boolean)),
    ];

    return ["All", ...uniqueCategories.sort((a, b) => a.localeCompare(b))];
  }, [products]);

  // Display each available variation as an individual product card.
  const filteredProducts = useMemo(() => {
    const searchValue = searchTerm.toLowerCase().trim();

    return products.flatMap((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      if (!matchesCategory) return [];

      return (product.variations || [])
        .filter((variation) => {
          const matchesSearch =
            !searchValue ||
            (product.name || "").toLowerCase().includes(searchValue) ||
            (product.description || "").toLowerCase().includes(searchValue) ||
            (product.category || "").toLowerCase().includes(searchValue) ||
            (variation.name || "").toLowerCase().includes(searchValue) ||
            (variation.size || "").toLowerCase().includes(searchValue) ||
            (variation.description || "").toLowerCase().includes(searchValue);

          return matchesSearch;
        })
        .map((variation, index) => ({
          product,
          variation,
          index,
        }));
    });
  }, [products, searchTerm, activeCategory]);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);

  function clearFilters() {
    setSearchTerm("");
    setActiveCategory("All");
  }

  return (
    <main className="min-h-screen bg-[#FAF9F5] pb-16">
      {/* Shop Heading */}
      <section className="bg-[#123D2B] px-4 py-7 text-white sm:px-8 sm:py-9">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8B85C]">
              Felicity Food Ventures
            </p>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Shop Our Products
            </h1>

            <p className="mt-2 max-w-md text-sm text-white/70">
              Quality groceries and everyday essentials, all in one place.
            </p>
          </div>

          <Link
            to="/cart"
            className="flex items-center justify-between rounded-2xl bg-[#123D2B] px-5 py-4 !text-white shadow-2xl transition-colors duration-300 ease-out hover:bg-[#245B3E] hover:!text-white"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <ShoppingCart size={19} className="!text-white" />
              </div>

              <div>
                <p className="text-sm font-bold !text-white">
                  View Cart ({cartCount})
                </p>

                <p className="text-xs !text-white/80">
                  Review your selected products
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-bold !text-white">
                {formatPrice(cartSubtotal)}
              </span>

              <ArrowRight size={18} className="!text-white" />
            </div>
          </Link>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="sticky top-0 z-30 border-b border-[#E8E5DC] bg-[#FAF9F5]/95 px-4 py-4 backdrop-blur-md sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search groceries, provisions..."
              className="w-full rounded-xl border border-[#E5E2D9] bg-white py-3 pl-11 pr-11 text-sm text-[#123D2B] outline-none transition placeholder:text-gray-400 focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#123D2B]"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {!loading && !loadError && products.length > 0 && (
            <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <SlidersHorizontal
                size={17}
                className="mr-1 shrink-0 text-[#245B3E]"
              />

              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    activeCategory === category
                      ? "bg-[#123D2B] text-white shadow-sm"
                      : "border border-[#E5E2D9] bg-white text-gray-600 hover:border-[#245B3E] hover:text-[#123D2B]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Product Listing */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-8 sm:pt-8">
        {loading ? (
          <div className="flex min-h-72 flex-col items-center justify-center text-center">
            <LoaderCircle size={35} className="animate-spin text-[#245B3E]" />

            <p className="mt-4 text-sm font-medium text-gray-500">
              Loading our products...
            </p>
          </div>
        ) : loadError ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D9D6CC] px-5 text-center">
            <PackageSearch size={38} className="mb-3 text-red-400" />

            <h2 className="text-lg font-bold text-[#123D2B]">
              Unable to load products
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              {loadError}
            </p>

            <button
              type="button"
              onClick={loadProducts}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#123D2B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245B3E]"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D9D6CC] px-5 text-center">
            <PackageSearch size={38} className="mb-3 text-[#245B3E]/50" />

            <h2 className="text-lg font-bold text-[#123D2B]">
              No products available yet
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              We're updating our shop. Please check back soon.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#123D2B] sm:text-xl">
                  {activeCategory === "All"
                    ? "Available Products"
                    : activeCategory}
                </h2>

                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "product" : "products"} found
                </p>
              </div>

              {(searchTerm || activeCategory !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-[#245B3E] underline underline-offset-4"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <motion.div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map(({ product, variation, index }) => (
                    <motion.div
                      key={`${product.id}-${variation.id || variation.name || index}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="min-w-0"
                    >
                      <ProductCard product={product} variation={variation} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D9D6CC] px-5 text-center">
                <PackageSearch size={38} className="mb-3 text-[#245B3E]/50" />

                <h3 className="text-lg font-bold text-[#123D2B]">
                  No products found
                </h3>

                <p className="mt-2 max-w-xs text-sm text-gray-500">
                  We couldn't find anything matching your search. Try another
                  product or category.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-full bg-[#123D2B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245B3E]"
                >
                  View all products
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Custom Order Prompt */}
      <section className="mx-4 mt-12 rounded-2xl bg-[#F0EDE3] p-5 sm:mx-8 sm:p-7 lg:mx-auto lg:max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#123D2B]">
              Can't find what you need?
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              Send us a custom shopping request.
            </p>
          </div>

          <Link
            to="/request"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#123D2B] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#245B3E]"
          >
            Request an Item
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Timed Floating Cart */}
      {/* Timed Floating Cart */}
      <AnimatePresence>
        {hasCartItems && showFloatingCart && (
          <motion.div
            key="floating-cart"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 35 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-lg"
          >
            <Link
              to="/cart"
              style={{ color: "#FFFFFF" }}
              className="flex items-center justify-between rounded-2xl bg-[#123D2B] px-5 py-4 !text-white shadow-2xl transition-colors duration-300 hover:bg-[#245B3E]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <ShoppingCart size={19} style={{ color: "#FFFFFF" }} />
                </div>

                <div>
                  <p className="text-sm font-bold" style={{ color: "#FFFFFF" }}>
                    View Cart ({cartCount})
                  </p>

                  <p
                    className="text-xs"
                    style={{ color: "#FFFFFF", opacity: 0.85 }}
                  >
                    Review your selected products
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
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

export default Shop;
