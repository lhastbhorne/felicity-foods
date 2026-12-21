import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
} from "lucide-react";

import { useCart } from "../../context/CartContext";

function formatPrice(price) {
  return `₦${Number(price).toLocaleString("en-NG")}`;
}

function Cart() {
  const { cartItems, cartCount, cartSubtotal, updateQuantity, removeFromCart } =
    useCart();

  return (
    <main className="min-h-screen bg-[#FAF9F5]">
      {/* Page Header */}
      <section className="bg-[#123D2B] px-5 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#E8B85C]"
          >
            <ArrowLeft size={17} />
            Continue shopping
          </Link>

          <div className="mt-7 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8B85C]">
                Your selection
              </p>

              <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
                Shopping Cart
              </h1>

              <p className="mt-3 text-sm font-medium text-white/85">
                Review your items before proceeding to checkout.
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3">
              <p className="text-2xl font-bold text-[#FFD477]">{cartCount}</p>
              <p className="text-xs font-medium text-white">
                {cartCount === 1 ? "Item" : "Items"} in your cart
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg rounded-3xl bg-white px-7 py-14 text-center shadow-sm"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#123D2B]/10">
              <ShoppingBag size={34} className="text-[#123D2B]" />
            </div>

            <h2 className="mt-7 text-2xl font-bold text-[#123D2B]">
              Your cart is waiting
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              You haven't added anything yet. Explore our store and find
              something you love.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#123D2B] bg-[#123D2B] px-7 py-4 text-sm font-bold !text-white shadow-md transition hover:border-[#245B3E] hover:bg-[#245B3E] hover:shadow-lg"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_370px]">
            {/* Cart Items */}
            <div>
              <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-[#123D2B]">Your Items</h2>

                <span className="text-xs font-medium text-gray-600 sm:text-sm">
                  {cartItems.length} different products
                </span>
              </div>

              <div className="space-y-4">
                <AnimatePresence initial={false}>
                  {cartItems.map((item) => {
                    const itemId = String(item.id ?? item.slug ?? item.name);

                    return (
                      <motion.article
                        key={itemId}
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-col gap-5 rounded-2xl border border-[#123D2B]/10 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
                      >
                        <Link
                          to={`/product/${encodeURIComponent(itemId)}`}
                          className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-[#F0EEE5] sm:h-28 sm:w-28"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#94651C]">
                            {item.category}
                          </p>

                          <Link to={`/product/${encodeURIComponent(itemId)}`}>
                            <h3 className="mt-2 text-lg font-bold text-[#123D2B] hover:text-[#94651C]">
                              {item.name}
                            </h3>
                          </Link>

                          <p className="mt-1 text-sm text-gray-600">
                            {formatPrice(item.price)}
                            {item.unit ? ` / ${item.unit}` : ""}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                            <div className="inline-flex items-center overflow-hidden rounded-full border border-[#123D2B]/20 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(itemId, item.quantity - 1)
                                }
                                aria-label={`Decrease ${item.name} quantity`}
                                className="flex h-10 w-10 items-center justify-center text-[#123D2B] transition hover:bg-[#EAEFE9] focus-visible:outline-2 focus-visible:outline-[#245B3E]"
                              >
                                <Minus size={16} />
                              </button>

                              <span className="min-w-10 text-center text-sm font-bold text-[#123D2B]">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(itemId, item.quantity + 1)
                                }
                                aria-label={`Increase ${item.name} quantity`}
                                className="flex h-10 w-10 items-center justify-center text-[#123D2B] transition hover:bg-[#EAEFE9] focus-visible:outline-2 focus-visible:outline-[#245B3E]"
                              >
                                <Plus size={16} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(itemId)}
                              className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold text-red-700 transition hover:bg-red-50 hover:text-red-900"
                            >
                              <Trash2 size={15} />
                              Remove
                            </button>
                          </div>
                        </div>

                        <div className="shrink-0 border-t border-gray-100 pt-3 text-left sm:border-0 sm:pt-0 sm:text-right">
                          <p className="text-xs font-medium text-gray-500">
                            Item total
                          </p>

                          <p className="mt-1 text-lg font-bold text-[#123D2B]">
                            {formatPrice(Number(item.price) * item.quantity)}
                          </p>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>

              <Link
                to="/shop"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#123D2B] transition hover:gap-3 hover:text-[#245B3E]"
              >
                <ArrowLeft size={17} />
                Continue shopping
              </Link>
            </div>

            {/* Order Summary */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-[#123D2B]/10 bg-white p-6 shadow-sm sm:p-8 lg:sticky lg:top-28"
            >
              <h2 className="text-xl font-bold text-[#123D2B]">
                Order Summary
              </h2>

              <div className="mt-7 space-y-4 border-b border-gray-200 pb-6">
                <div className="flex justify-between gap-3 text-sm text-gray-600">
                  <span>Products ({cartCount} items)</span>
                  <span className="font-bold text-[#123D2B]">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm text-gray-600">
                  <span>Delivery</span>
                  <span className="font-semibold text-gray-700">
                    Confirmed later
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 py-6">
                <span className="font-bold text-[#123D2B]">Subtotal</span>

                <span className="text-xl font-extrabold text-[#123D2B] sm:text-2xl">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>

              <p className="mb-6 text-xs leading-6 text-gray-600">
                Delivery charges and final order cost will be confirmed by our
                team after reviewing your order.
              </p>

              <Link
                to="/checkout"
                className="group flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-2 border-[#123D2B] bg-[#123D2B] px-6 py-4 text-center text-sm font-extrabold !text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#245B3E] hover:bg-[#245B3E] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123D2B]"
              >
                <span className="!text-white">Proceed to Checkout</span>

                <ArrowRight
                  size={19}
                  className="shrink-0 text-white transition-transform group-hover:translate-x-1"
                />
              </Link>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-gray-600">
                <ShoppingCart size={15} className="text-[#245B3E]" />
                Your cart is saved on this device.
              </div>
            </motion.aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default Cart;
