import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBasket,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  shoppingList: "",
  recipientName: "",
  recipientPhone: "",
  address: "",
  city: "",
  state: "",
  country: "",
  instructions: "",
};

function Request() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    }

    if (!form.shoppingList.trim()) {
      newErrors.shoppingList = "Please list the products you need.";
    }

    if (!form.address.trim()) {
      newErrors.address = "Please enter the delivery address.";
    }

    if (!form.city.trim()) {
      newErrors.city = "Please enter the city.";
    }

    if (!form.country.trim()) {
      newErrors.country = "Please enter the country.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    const message = `
FELICITY FOOD VENTURES - CUSTOM SHOPPING REQUEST

CUSTOMER DETAILS
Name: ${form.fullName}
Email: ${form.email}
Phone: ${form.phone}

SHOPPING LIST
${form.shoppingList}

RECIPIENT DETAILS
Name: ${form.recipientName || "Same as customer"}
Phone: ${form.recipientPhone || "Not provided"}

DELIVERY ADDRESS
Address: ${form.address}
City: ${form.city}
State/Region: ${form.state || "Not provided"}
Country: ${form.country}

SPECIAL INSTRUCTIONS
${form.instructions || "None"}

Please review this request and confirm product availability and final cost.
    `.trim();

    const whatsappUrl = `https://wa.me/2348147020274?text=${encodeURIComponent(message)}`;

    window.location.assign(whatsappUrl);
  }

  const inputClass =
    "w-full rounded-xl border border-[#DCDDD4] bg-white px-4 py-3.5 text-sm text-[#123D2B] outline-none transition placeholder:text-gray-400 focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10";

  const labelClass = "mb-2 block text-sm font-bold text-[#123D2B]";

  function ErrorMessage({ children }) {
    return children ? (
      <p className="mt-1.5 text-xs font-medium text-red-600">{children}</p>
    ) : null;
  }

  return (
    <main className="min-h-screen bg-[#FAF9F5]">
      {/* Header */}
      <section className="bg-[#123D2B] px-5 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-[#E8B85C]"
          >
            <ArrowLeft size={17} />
            Back to Shop
          </Link>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#E8B85C]">
              <ShoppingBasket size={30} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8B85C]">
                Personal Shopping
              </p>

              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                Request What You Need
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80">
            Couldn't find what you're looking for? Tell us what you need, and
            our team will review your request and get back to you with
            availability and pricing.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-[#123D2B]/10 bg-white p-5 shadow-sm sm:p-9"
          noValidate
        >
          {/* Customer Details */}
          <div>
            <h2 className="text-xl font-bold text-[#123D2B]">
              Your Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Tell us how to reach you about your request.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={inputClass}
                />
                <ErrorMessage>{errors.fullName}</ErrorMessage>
              </div>

              <div>
                <label className={labelClass}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                />
                <ErrorMessage>{errors.email}</ErrorMessage>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Include your country code"
                  className={inputClass}
                />
                <ErrorMessage>{errors.phone}</ErrorMessage>
              </div>
            </div>
          </div>

          <div className="my-9 h-px bg-gray-100" />

          {/* Shopping List */}
          <div>
            <h2 className="text-xl font-bold text-[#123D2B]">
              Your Shopping List
            </h2>

            <p className="mt-1 text-sm leading-6 text-gray-500">
              List the products, quantities, brands or preferences you would
              like us to source.
            </p>

            <div className="mt-5">
              <label className={labelClass}>
                What would you like to buy from us? *
              </label>

              <textarea
                name="shoppingList"
                value={form.shoppingList}
                onChange={handleChange}
                rows={6}
                placeholder={
                  "Example:\n5kg rice\n2 bottles cooking oil\n1 carton of noodles\nFresh tomatoes"
                }
                className={`${inputClass} resize-y`}
              />

              <ErrorMessage>{errors.shoppingList}</ErrorMessage>
            </div>
          </div>

          <div className="my-9 h-px bg-gray-100" />

          {/* Recipient */}
          <div>
            <h2 className="text-xl font-bold text-[#123D2B]">
              Recipient Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              If someone else will receive the shopping, provide their details
              below.
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Recipient Name</label>
                <input
                  name="recipientName"
                  value={form.recipientName}
                  onChange={handleChange}
                  placeholder="Recipient's full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Recipient Phone</label>
                <input
                  type="tel"
                  name="recipientPhone"
                  value={form.recipientPhone}
                  onChange={handleChange}
                  placeholder="Recipient's phone number"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="my-9 h-px bg-gray-100" />

          {/* Delivery */}
          <div>
            <h2 className="text-xl font-bold text-[#123D2B]">
              Delivery Information
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label className={labelClass}>Delivery Address *</label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Street address and house number"
                  className={inputClass}
                />
                <ErrorMessage>{errors.address}</ErrorMessage>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>City *</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className={inputClass}
                  />
                  <ErrorMessage>{errors.city}</ErrorMessage>
                </div>

                <div>
                  <label className={labelClass}>State / Region</label>
                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State or region"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Country *</label>
                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  placeholder="Country"
                  className={inputClass}
                />
                <ErrorMessage>{errors.country}</ErrorMessage>
              </div>
            </div>
          </div>

          <div className="my-9 h-px bg-gray-100" />

          {/* Instructions */}
          <div>
            <h2 className="text-xl font-bold text-[#123D2B]">
              Special Instructions
            </h2>

            <textarea
              name="instructions"
              value={form.instructions}
              onChange={handleChange}
              rows={4}
              placeholder="Any additional information we should know?"
              className={`${inputClass} mt-5 resize-y`}
            />
          </div>

          {/* Notice */}
          <div className="mt-8 flex gap-3 rounded-2xl bg-[#F5F2E9] p-4">
            <CheckCircle2
              size={21}
              className="mt-0.5 shrink-0 text-[#245B3E]"
            />

            <p className="text-xs leading-6 text-gray-700">
              Submitting this request does not mean your order is confirmed. Our
              team will review your shopping list, check availability and
              communicate the final cost with you.
            </p>
          </div>

          <button
            type="submit"
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#123D2B] px-6 py-4 text-sm font-bold !text-white shadow-md transition hover:bg-[#245B3E] hover:shadow-lg"
          >
            <MessageCircle size={19} />
            Send Shopping Request
            <ArrowRight size={18} />
          </button>

          <p className="mt-4 text-center text-xs leading-6 text-gray-500">
            WhatsApp will open with your request prepared. You will need to
            press Send in WhatsApp to deliver it to our team.
          </p>
        </motion.form>
      </section>
    </main>
  );
}

export default Request;
