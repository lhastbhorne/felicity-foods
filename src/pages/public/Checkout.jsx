import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  MapPin,
  User,
  Phone,
  Mail,
  Package,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import { createOrder } from "../../services/orders/orderService";
import LoadingState from "../../components/ui/LoadingState";
import ErrorState from "../../components/ui/ErrorState";

function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

const initialForm = {
  fullName: "",
  email: "",
  whatsappNumber: "",
  alternativePhone: "",
  address: "",
  city: "",
  state: "",
  shoppingForSomeoneElse: false,
  recipientName: "",
  recipientPhone: "",
  instructions: "",
};

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartCount, cartSubtotal, clearCart } = useCart();

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
      form: "",
    }));

    setSubmitError("");
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    const normalizedWhatsApp = formData.whatsappNumber.replace(/[\s()-]/g, "");

    if (!normalizedWhatsApp) {
      newErrors.whatsappNumber = "Please enter your WhatsApp number.";
    } else if (!/^(?:\+234|234|0)[789][01]\d{8}$/.test(normalizedWhatsApp)) {
      newErrors.whatsappNumber = "Please enter a valid Nigerian phone number.";
    }

    const normalizedAlternativePhone = formData.alternativePhone.replace(
      /[\s()-]/g,
      "",
    );

    if (
      normalizedAlternativePhone &&
      !/^(?:\+234|234|0)[789][01]\d{8}$/.test(normalizedAlternativePhone)
    ) {
      newErrors.alternativePhone =
        "Please enter a valid Nigerian phone number.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Please enter your delivery address.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    if (!formData.state.trim()) {
      newErrors.state = "Please enter your state.";
    }

    if (formData.shoppingForSomeoneElse) {
      if (!formData.recipientName.trim()) {
        newErrors.recipientName = "Please enter the recipient's name.";
      }

      const normalizedRecipientPhone = formData.recipientPhone.replace(
        /[\s()-]/g,
        "",
      );

      if (
        !normalizedRecipientPhone ||
        !/^(?:\+234|234|0)[789][01]\d{8}$/.test(normalizedRecipientPhone)
      ) {
        newErrors.recipientPhone =
          "Please enter a valid Nigerian recipient phone number.";
      }
    }

    if (cartItems.length === 0) {
      newErrors.form = "Your cart is empty. Please add products first.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setSubmitError("");

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);

    try {
      const orderDraft = {
        customer: {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          whatsappNumber: formData.whatsappNumber.trim(),
          alternativePhone: formData.alternativePhone.trim(),
        },

        delivery: {
          address: formData.address.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          shoppingForSomeoneElse: formData.shoppingForSomeoneElse,
          recipientName: formData.shoppingForSomeoneElse
            ? formData.recipientName.trim()
            : "",
          recipientPhone: formData.shoppingForSomeoneElse
            ? formData.recipientPhone.trim()
            : "",
          instructions: formData.instructions.trim(),
        },

        items: cartItems.map((item) => ({
          id: String(item.id ?? item.slug ?? item.name),
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity),
          image: item.image || "",
          unit: item.unit ?? "",
        })),

        cartCount: Number(cartCount),
        subtotal: Number(cartSubtotal),
        currency: "NGN",
      };

      // Save the order permanently to Firestore.
      const savedOrder = await createOrder(orderDraft);

      // Clear the cart only after the order has been saved.
      clearCart();

      // Navigate to the confirmation page with the saved order.
      navigate("/order-success", {
        replace: true,
        state: {
          order: savedOrder,
        },
      });
    } catch (error) {
      console.error("Checkout submission error:", error);

      setSubmitError(
        "We couldn't submit your order. Please check your internet connection and try again.",
      );

      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const inputClass = (fieldName) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-[#123D2B] outline-none transition placeholder:text-gray-400 focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10 ${
      errors[fieldName] ? "border-red-400" : "border-gray-200"
    }`;

  const sectionAnimation = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45 },
  };

  if (submitting) {
    return <LoadingState message="Submitting your order..." />;
  }

  return (
    <main className="min-h-screen bg-[#FAF9F5]">
      {/* Page Header */}
      <section className="bg-[#123D2B] px-5 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-[#E8B85C]"
          >
            <ArrowLeft size={17} />
            Back to cart
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#E8B85C]">
              Almost there
            </p>

            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
              Checkout
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
              Tell us where to deliver your shopping and how we can reach you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        {cartItems.length === 0 ? (
          <motion.div
            {...sectionAnimation}
            className="mx-auto max-w-lg rounded-3xl bg-white p-10 text-center shadow-sm"
          >
            <ShoppingBag size={40} className="mx-auto text-[#245B3E]" />

            <h2 className="mt-5 text-2xl font-bold text-[#123D2B]">
              Nothing to checkout yet
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Add some products to your cart before proceeding to checkout.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#123D2B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#245B3E]"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid items-start gap-10 lg:grid-cols-[1fr_370px]"
          >
            {/* Customer Form */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <AnimatePresence mode="wait">
                {submitError && (
                  <motion.div
                    key="checkout-error"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <ErrorState
                      title="Unable to submit your order"
                      message={submitError}
                      onRetry={() => {
                        setSubmitError("");
                        setSubmitting(false);
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {errors.form && (
                <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                  {errors.form}
                </p>
              )}

              {/* Contact Information */}
              <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D2B]/10">
                    <User size={21} className="text-[#123D2B]" />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#123D2B]">
                      Contact Information
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      How can we reach you?
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="fullName"
                      className="text-sm font-semibold text-[#123D2B]"
                    >
                      Full Name *
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className={inputClass("fullName")}
                    />

                    {errors.fullName && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="flex items-center gap-2 text-sm font-semibold text-[#123D2B]"
                    >
                      <Mail size={15} />
                      Email Address *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={inputClass("email")}
                    />

                    {errors.email && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="whatsappNumber"
                      className="flex items-center gap-2 text-sm font-semibold text-[#123D2B]"
                    >
                      <Phone size={15} />
                      WhatsApp Number *
                    </label>

                    <input
                      id="whatsappNumber"
                      name="whatsappNumber"
                      type="tel"
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      placeholder="08012345678"
                      autoComplete="tel"
                      className={inputClass("whatsappNumber")}
                    />

                    {errors.whatsappNumber && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.whatsappNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="alternativePhone"
                      className="flex items-center gap-2 text-sm font-semibold text-[#123D2B]"
                    >
                      <Phone size={15} />
                      Alternative Phone Number (Optional)
                    </label>

                    <input
                      id="alternativePhone"
                      name="alternativePhone"
                      type="tel"
                      value={formData.alternativePhone}
                      onChange={handleChange}
                      placeholder="08012345678"
                      autoComplete="tel"
                      className={inputClass("alternativePhone")}
                    />

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Only fill this in if your regular calling number is
                      different from your WhatsApp number.
                    </p>

                    {errors.alternativePhone && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.alternativePhone}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* Delivery Information */}
              <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D2B]/10">
                    <MapPin size={21} className="text-[#123D2B]" />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#123D2B]">
                      Delivery Details
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Where should we deliver your shopping?
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="address"
                      className="text-sm font-semibold text-[#123D2B]"
                    >
                      Delivery Address *
                    </label>

                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows={3}
                      placeholder="House number, street and area"
                      autoComplete="street-address"
                      className={`${inputClass("address")} resize-y`}
                    />

                    {errors.address && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="city"
                        className="text-sm font-semibold text-[#123D2B]"
                      >
                        City *
                      </label>

                      <input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="e.g. Lagos"
                        autoComplete="address-level2"
                        className={inputClass("city")}
                      />

                      {errors.city && (
                        <p className="mt-2 text-xs text-red-500">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="state"
                        className="text-sm font-semibold text-[#123D2B]"
                      >
                        State *
                      </label>

                      <input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="e.g. Lagos State"
                        autoComplete="address-level1"
                        className={inputClass("state")}
                      />

                      {errors.state && (
                        <p className="mt-2 text-xs text-red-500">
                          {errors.state}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Shopping for Someone Else */}
              <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                <label className="flex cursor-pointer items-start gap-4">
                  <input
                    type="checkbox"
                    name="shoppingForSomeoneElse"
                    checked={formData.shoppingForSomeoneElse}
                    onChange={handleChange}
                    className="mt-1 h-5 w-5 accent-[#245B3E]"
                  />

                  <span>
                    <span className="block font-bold text-[#123D2B]">
                      I'm shopping for someone else
                    </span>

                    <span className="mt-1 block text-sm leading-6 text-gray-500">
                      Select this if the recipient is different from the
                      customer placing the order.
                    </span>
                  </span>
                </label>

                <AnimatePresence>
                  {formData.shoppingForSomeoneElse && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-6 grid gap-5 overflow-hidden sm:grid-cols-2"
                    >
                      <div>
                        <label
                          htmlFor="recipientName"
                          className="text-sm font-semibold text-[#123D2B]"
                        >
                          Recipient's Name *
                        </label>

                        <input
                          id="recipientName"
                          name="recipientName"
                          value={formData.recipientName}
                          onChange={handleChange}
                          placeholder="Recipient's full name"
                          className={inputClass("recipientName")}
                        />

                        {errors.recipientName && (
                          <p className="mt-2 text-xs text-red-500">
                            {errors.recipientName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="recipientPhone"
                          className="text-sm font-semibold text-[#123D2B]"
                        >
                          Recipient's Phone *
                        </label>

                        <input
                          id="recipientPhone"
                          name="recipientPhone"
                          type="tel"
                          value={formData.recipientPhone}
                          onChange={handleChange}
                          placeholder="08012345678"
                          className={inputClass("recipientPhone")}
                        />

                        {errors.recipientPhone && (
                          <p className="mt-2 text-xs text-red-500">
                            {errors.recipientPhone}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {/* Additional Instructions */}
              <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <Package size={21} className="text-[#245B3E]" />

                  <h2 className="text-xl font-bold text-[#123D2B]">
                    Additional Instructions
                  </h2>
                </div>

                <textarea
                  id="instructions"
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Any delivery notes or special instructions? (Optional)"
                  className={`${inputClass("instructions")} resize-y`}
                />
              </section>
            </motion.div>

            {/* Order Summary */}
            <motion.aside
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:sticky lg:top-28"
            >
              <h2 className="text-xl font-bold text-[#123D2B]">Your Order</h2>

              <div className="mt-6 max-h-72 space-y-4 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={item.id ?? item.slug ?? item.name}
                    className="flex items-center gap-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F0EEE5]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />

                      <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#123D2B] px-1 text-[10px] font-bold text-white">
                        {item.quantity}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#123D2B]">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-[#123D2B]">
                      {formatPrice(Number(item.price) * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 border-t border-gray-100 pt-6">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Items ({cartCount})</span>

                  <span className="font-semibold text-[#123D2B]">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-500">
                  <span>Delivery</span>
                  <span className="text-xs">To be confirmed</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-6">
                <span className="font-bold text-[#123D2B]">Subtotal</span>

                <span className="text-2xl font-bold text-[#123D2B]">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>

              <div className="mt-6 rounded-xl bg-[#F0EEE5] p-4">
                <p className="text-xs leading-6 text-gray-600">
                  Your order will be reviewed by our team. Product availability,
                  delivery charges and the final amount will be confirmed before
                  payment.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#123D2B] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#245B3E] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    Submitting order...
                    <LoaderCircle size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Submit Order
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={15} />
                No payment is collected at this stage.
              </div>
            </motion.aside>
          </form>
        )}
      </section>
    </main>
  );
}

export default Checkout;
