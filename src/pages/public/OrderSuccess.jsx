import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import {
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
  MessageCircle,
  Package,
} from "lucide-react";

function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-[#FAF9F5] px-5">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#123D2B]/10">
            <Package size={35} className="text-[#123D2B]" />
          </div>

          <h1 className="mt-6 text-2xl font-bold text-[#123D2B]">
            No order details found
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            This page needs an active checkout session to display your order
            details.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#123D2B] px-7 py-4 text-sm font-bold !text-white transition hover:bg-[#245B3E]"
          >
            Return to Shop
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  const customer = order.customer || {};
  const delivery = order.delivery || {};

  return (
    <main className="min-h-screen bg-[#FAF9F5] px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        {/* Confirmation */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#245B3E]/10">
            <CheckCircle2 size={43} className="text-[#245B3E]" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#A77B31]">
            Thank you for shopping with us
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#123D2B] sm:text-4xl">
            Your checkout details are ready!
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600">
            Your order details have been prepared. Our team will need to review
            product availability, delivery charges and the final amount before
            your order can be confirmed.
          </p>
        </motion.div>

        {/* Order Summary */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 overflow-hidden rounded-3xl border border-[#123D2B]/10 bg-white shadow-sm"
        >
          <div className="bg-[#123D2B] px-6 py-6 text-white sm:px-8">
            <div className="flex items-center gap-3">
              <ShoppingBag size={22} className="text-[#E8B85C]" />
              <h2 className="text-lg font-bold">Order Summary</h2>
            </div>

            <p className="mt-2 text-sm text-white/75">
              {order.cartCount || order.items?.length || 0} items in your order
            </p>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <div>
              <h3 className="text-sm font-bold text-[#123D2B]">
                Customer Information
              </h3>

              <div className="mt-3 space-y-2 text-sm text-gray-600">
                <p>{customer.fullName}</p>
                <p>{customer.email}</p>
                <p>{customer.phone}</p>
              </div>
            </div>

            <div className="h-px bg-gray-100" />

            <div>
              <h3 className="text-sm font-bold text-[#123D2B]">
                Delivery Information
              </h3>

              <div className="mt-3 space-y-2 text-sm text-gray-600">
                <p>{delivery.address}</p>
                <p>
                  {[delivery.city, delivery.state].filter(Boolean).join(", ")}
                </p>

                {delivery.shoppingForSomeoneElse && (
                  <>
                    <p className="pt-2 font-semibold text-[#123D2B]">
                      Recipient
                    </p>
                    <p>{delivery.recipientName}</p>
                    <p>{delivery.recipientPhone}</p>
                  </>
                )}
              </div>
            </div>

            <div className="h-px bg-gray-100" />

            <div>
              <h3 className="text-sm font-bold text-[#123D2B]">Products</h3>

              <div className="mt-4 space-y-4">
                {order.items?.map((item) => (
                  <div
                    key={String(item.id ?? item.name)}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#123D2B]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="shrink-0 font-bold text-[#123D2B]">
                      {formatPrice(Number(item.price) * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-gray-100" />

            <div className="flex items-center justify-between gap-3">
              <span className="font-bold text-[#123D2B]">
                Estimated Subtotal
              </span>

              <span className="text-xl font-extrabold text-[#245B3E]">
                {formatPrice(order.subtotal)}
              </span>
            </div>

            <p className="text-xs leading-6 text-gray-500">
              This is the product subtotal only. Delivery charges and final
              costs will be confirmed by our team.
            </p>
          </div>
        </motion.section>

        {/* Next Step */}
        <div className="mt-7 rounded-2xl border border-[#E8B85C]/40 bg-[#E8B85C]/10 p-6">
          <h3 className="font-bold text-[#123D2B]">What happens next?</h3>

          <p className="mt-2 text-sm leading-7 text-gray-700">
            Your checkout details are currently available in this session. The
            order is not yet permanently recorded or confirmed. Please contact
            our team to arrange review and confirmation.
          </p>

          <a
            href="https://wa.me/2348147020274"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#123D2B] px-6 py-4 text-sm font-bold !text-white transition hover:bg-[#245B3E] sm:w-auto"
          >
            <MessageCircle size={19} />
            Contact Us on WhatsApp
          </a>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#245B3E] transition hover:gap-3"
          >
            Continue Shopping
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default OrderSuccess;
