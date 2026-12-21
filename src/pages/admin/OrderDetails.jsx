import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  CalendarDays,
  Package,
  UserRound,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  X,
  Check,
  XCircle,
  MessageCircle,
  Receipt,
  MapPin,
} from "lucide-react";
import { doc, getDoc } from "firebase/firestore";

import { db } from "../../services/firebase/firebase";
import {
  getOrderById,
  updateOrderReview,
} from "../../services/orders/orderService";

function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

function formatDate(timestamp) {
  if (!timestamp) return "Date unavailable";

  const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getWhatsAppNumber(phone) {
  let number = String(phone || "").replace(/\D/g, "");

  if (number.startsWith("0")) {
    number = `234${number.slice(1)}`;
  }

  return number;
}

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  pending_review: "bg-amber-50 text-amber-700 border-amber-200",
  approved: "bg-green-50 text-green-700 border-green-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

function StatusBadge({ status }) {
  const normalizedStatus = status === "pending_review" ? "pending" : status;

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
        statusStyles[normalizedStatus] ||
        "border-gray-200 bg-gray-100 text-gray-600"
      }`}
    >
      {normalizedStatus || "Unknown"}
    </span>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="border-b border-gray-100 py-3 last:border-0">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-[#123D2B]">
        {value || "Not provided"}
      </p>
    </div>
  );
}

function ReviewModal({
  type,
  onClose,
  onSubmit,
  saving,
  deliveryFee,
  setDeliveryFee,
  rejectionReason,
  setRejectionReason,
  subtotal,
}) {
  const isAccept = type === "accept";
  const total = Number(subtotal || 0) + Number(deliveryFee || 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-bold text-[#123D2B]">
              {isAccept ? "Accept Order" : "Reject Order"}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {isAccept
                ? "Confirm the delivery fee and prepare payment instructions."
                : "Provide a reason for cancelling this order."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="space-y-5 p-5">
            {isAccept ? (
              <>
                <div className="rounded-xl bg-[#FAF9F5] p-4">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500">Goods subtotal</span>
                    <span className="font-semibold text-[#123D2B]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between gap-3 text-sm">
                    <span className="text-gray-500">Delivery fee</span>
                    <span className="font-semibold text-[#123D2B]">
                      {formatPrice(deliveryFee)}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between gap-3 border-t border-gray-200 pt-3">
                    <span className="font-bold text-[#123D2B]">
                      Total payment
                    </span>
                    <span className="text-lg font-bold text-[#123D2B]">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="deliveryFee"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Transport / Delivery Fee (₦)
                  </label>

                  <input
                    id="deliveryFee"
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={deliveryFee}
                    onChange={(event) => setDeliveryFee(event.target.value)}
                    placeholder="Enter delivery fee"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#123D2B] focus:ring-2 focus:ring-[#123D2B]/10"
                  />
                </div>

                <p className="text-xs leading-5 text-gray-500">
                  The customer's payment message will include the goods
                  subtotal, delivery fee, total and your saved bank details.
                </p>
              </>
            ) : (
              <div>
                <label
                  htmlFor="rejectionReason"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Reason for rejecting this order
                </label>

                <textarea
                  id="rejectionReason"
                  required
                  minLength={5}
                  rows={4}
                  value={rejectionReason}
                  onChange={(event) => setRejectionReason(event.target.value)}
                  placeholder="Explain why this order cannot be fulfilled..."
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#123D2B] focus:ring-2 focus:ring-[#123D2B]/10"
                />

                <p className="mt-2 text-xs text-gray-500">
                  This reason will be included in the WhatsApp message prepared
                  for the customer.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold !text-white disabled:opacity-60 ${
                isAccept
                  ? "bg-[#123D2B] hover:bg-[#245B3E]"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {saving ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : isAccept ? (
                <Check size={17} />
              ) : (
                <XCircle size={17} />
              )}

              {saving
                ? "Processing..."
                : isAccept
                  ? "Accept Order"
                  : "Reject Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function OrderDetails() {
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeModal, setActiveModal] = useState("");
  const [deliveryFee, setDeliveryFee] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [saving, setSaving] = useState(false);

  const [whatsappMessage, setWhatsappMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const [notice, setNotice] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    let isMounted = true;

    async function loadOrder() {
      try {
        setLoading(true);
        setError("");

        const result = await getOrderById(orderId);

        if (isMounted) {
          setOrder(result);
        }
      } catch (err) {
        console.error("Unable to load order details:", err);

        if (isMounted) {
          setError("Unable to load this order. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadOrder();

    return () => {
      isMounted = false;
    };
  }, [orderId]);

  function closeModal() {
    if (saving) return;
    setActiveModal("");
  }

  function prepareWhatsAppMessage(message, phone) {
    const number = getWhatsAppNumber(phone);

    setWhatsappMessage(message);
    setWhatsappUrl(
      number
        ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
        : "",
    );
  }

  async function handleAcceptOrder(event) {
    event.preventDefault();

    const fee = Number(deliveryFee);

    if (!Number.isFinite(fee) || fee < 0 || deliveryFee === "") {
      setNotice({
        type: "error",
        text: "Enter a valid delivery fee.",
      });
      return;
    }

    setSaving(true);
    setNotice({ type: "", text: "" });

    try {
      // Retrieve the private bank details saved by the administrator.
      const settingsSnapshot = await getDoc(doc(db, "settings", "store"));

      if (!settingsSnapshot.exists()) {
        throw new Error("Payment settings could not be found.");
      }

      const bankDetails = settingsSnapshot.data();

      if (
        !bankDetails.bankName ||
        !bankDetails.accountName ||
        !bankDetails.accountNumber
      ) {
        throw new Error(
          "Complete the bank name, account name and account number in Admin Settings before accepting orders.",
        );
      }

      const subtotal = Number(order.subtotal || 0);
      const total = subtotal + fee;

      await updateOrderReview(orderId, {
        status: "approved",
        deliveryFee: fee,
        total,
        rejectionReason: "",
      });

      setOrder((previous) => ({
        ...previous,
        status: "approved",
        deliveryFee: fee,
        total,
        rejectionReason: "",
      }));

      const customerName = order.customer?.fullName || "Customer";

      const message = [
        `Hello ${customerName},`,
        "",
        `Your order ${order.orderRef || ""} from ${bankDetails.businessName || "Felicity Food Ventures"} has been accepted.`,
        "",
        `Goods subtotal: ${formatPrice(subtotal)}`,
        `Delivery fee: ${formatPrice(fee)}`,
        `Total payment: ${formatPrice(total)}`,
        "",
        "Please make your payment using the bank details below:",
        `Bank: ${bankDetails.bankName}`,
        `Account Name: ${bankDetails.accountName}`,
        `Account Number: ${bankDetails.accountNumber}`,
        "",
        "Please send us your payment confirmation after completing the transfer.",
        "",
        "Thank you for shopping with us.",
        bankDetails.businessName || "Felicity Food Ventures",
      ].join("\n");

     prepareWhatsAppMessage(
       message,
       order.customer?.whatsappNumber || order.customer?.phone,
     );

      setActiveModal("");

      setNotice({
        type: "success",
        text: "Order accepted. Review the prepared WhatsApp message below and send it to the customer.",
      });
    } catch (err) {
      console.error("Unable to accept order:", err);

      setNotice({
        type: "error",
        text: err.message || "Unable to accept this order.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleRejectOrder(event) {
    event.preventDefault();

    const reason = rejectionReason.trim();

    if (reason.length < 5) {
      setNotice({
        type: "error",
        text: "Please provide a clear reason for rejecting this order.",
      });
      return;
    }

    setSaving(true);
    setNotice({ type: "", text: "" });

    try {
      await updateOrderReview(orderId, {
        status: "rejected",
        rejectionReason: reason,
        deliveryFee: null,
        total: null,
      });

      setOrder((previous) => ({
        ...previous,
        status: "rejected",
        rejectionReason: reason,
        deliveryFee: null,
        total: null,
      }));

      const customerName = order.customer?.fullName || "Customer";
      const businessName = "Felicity Food Ventures";

      const message = [
        `Hello ${customerName},`,
        "",
        `We regret to inform you that your order ${order.orderRef || ""} could not be processed.`,
        "",
        `Reason: ${reason}`,
        "",
        "We apologise for any inconvenience this may cause. Please contact us if you need further assistance.",
        "",
        `Thank you for considering ${businessName}.`,
      ].join("\n");

    prepareWhatsAppMessage(
      message,
      order.customer?.whatsappNumber || order.customer?.phone,
    );

      setActiveModal("");

      setNotice({
        type: "success",
        text: "Order rejected. Review the prepared WhatsApp message below and send it to the customer.",
      });
    } catch (err) {
      console.error("Unable to reject order:", err);

      setNotice({
        type: "error",
        text: err.message || "Unable to reject this order.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#FAF9F5]">
        <div className="text-center">
          <LoaderCircle
            size={32}
            className="mx-auto animate-spin text-[#123D2B]"
          />
          <p className="mt-3 text-sm text-gray-500">Loading order details...</p>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FAF9F5] px-5 text-center">
        <AlertCircle size={40} className="text-red-400" />

        <h2 className="mt-4 text-xl font-bold text-[#123D2B]">
          {error ? "Something went wrong" : "Order not found"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "This order may have been removed or does not exist."}
        </p>

        <Link
          to="/admin/orders"
          className="mt-5 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-semibold !text-white hover:bg-[#245B3E] hover:!text-white"
        >
          Back to Orders
        </Link>
      </main>
    );
  }

  const customer = order.customer || {};
  const items = Array.isArray(order.items) ? order.items : [];

  const itemCount =
    order.cartCount ??
    items.reduce((total, item) => total + Number(item.quantity || 0), 0);

  const isPending =
    order.status === "pending" || order.status === "pending_review";

  return (
    <main className="min-h-screen bg-[#FAF9F5] p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <Link
          to="/admin/orders"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#123D2B]"
        >
          <ArrowLeft size={17} />
          Back to Orders
        </Link>

        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#A77B31]">
              Store Management
            </p>

            <h1 className="mt-2 text-2xl font-bold text-[#123D2B] sm:text-3xl">
              Order Details
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              {order.orderRef || "No order reference"}
            </p>
          </div>

          <StatusBadge status={order.status} />
        </div>
      </div>

      {notice.text && (
        <div
          className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
            notice.type === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
          )}

          <p className="text-sm font-medium">{notice.text}</p>
        </div>
      )}

      {/* WhatsApp Message */}
      {whatsappMessage && (
        <section className="mb-6 rounded-2xl border border-green-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <MessageCircle size={21} />
            </div>

            <div>
              <h2 className="font-bold text-[#123D2B]">
                Customer WhatsApp Message
              </h2>
              <p className="text-xs text-gray-500">
                Review the message before sending.
              </p>
            </div>
          </div>

          <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-[#FAF9F5] p-4 text-sm leading-6 text-gray-700">
            {whatsappMessage}
          </pre>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold !text-white transition hover:bg-green-700 hover:!text-white sm:w-auto"
            >
              <MessageCircle size={18} />
              Send Message on WhatsApp
            </a>
          ) : (
            <p className="mt-4 text-sm font-medium text-red-600">
              This customer has no valid phone number. You can copy the message
              and contact them manually.
            </p>
          )}
        </section>
      )}

      {/* Order Actions */}
      {isPending && (
        <section className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-[#123D2B]">Review This Order</h2>

          <p className="mt-1 text-sm text-gray-500">
            Accept the order and calculate its delivery fee, or reject it with a
            reason for the customer.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setDeliveryFee("");
                setActiveModal("accept");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#245B3E] hover:!text-white"
            >
              <CheckCircle2 size={18} />
              Accept Order
            </button>

            <button
              type="button"
              onClick={() => {
                setRejectionReason("");
                setActiveModal("reject");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
            >
              <XCircle size={18} />
              Reject Order
            </button>
          </div>
        </section>
      )}

      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <CalendarDays size={20} className="text-[#123D2B]" />
            <div>
              <p className="text-xs text-gray-400">Order Date</p>
              <p className="mt-1 text-sm font-semibold text-[#123D2B]">
                {formatDate(order.createdAt)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Package size={20} className="text-[#123D2B]" />
            <div>
              <p className="text-xs text-gray-400">Total Items</p>
              <p className="mt-1 text-sm font-semibold text-[#123D2B]">
                {itemCount}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Receipt size={20} className="text-[#123D2B]" />
            <div>
              <p className="text-xs text-gray-400">Goods Subtotal</p>
              <p className="mt-1 text-sm font-bold text-[#123D2B]">
                {formatPrice(order.subtotal)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Customer Information */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-3">
            <UserRound size={20} className="text-[#123D2B]" />
            <h2 className="font-bold text-[#123D2B]">Customer Information</h2>
          </div>

          <DetailRow label="Full Name" value={customer.fullName} />

          <DetailRow
            label="WhatsApp Number"
            value={customer.whatsappNumber || customer.phone}
          />

          {customer.alternativePhone && (
            <DetailRow
              label="Alternative Phone Number"
              value={customer.alternativePhone}
            />
          )}

          <DetailRow label="Email Address" value={customer.email} />
        </section>

        {/* Ordered Items */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-5 flex items-center gap-3">
            <Package size={20} className="text-[#123D2B]" />
            <h2 className="font-bold text-[#123D2B]">Ordered Items</h2>
          </div>

          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No item details are available for this order.
            </p>
          ) : (
            <div className="divide-y divide-gray-100">
              {items.map((item, index) => (
                <div
                  key={item.id || item.variationId || index}
                  className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center"
                >
                  {item.image || item.images?.[0] ? (
                    <img
                      src={item.image || item.images?.[0]}
                      alt={item.name || "Order item"}
                      className="h-16 w-16 rounded-xl bg-gray-50 object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#FAF9F5] text-[#123D2B]/40">
                      <Package size={25} />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#123D2B]">
                      {item.name || "Product"}
                    </p>

                    {item.variationName && (
                      <p className="mt-1 text-xs text-gray-500">
                        {item.variationName}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-gray-500">
                      Quantity: {item.quantity || 0}
                    </p>
                  </div>

                  <p className="text-sm font-bold text-[#123D2B]">
                    {formatPrice(
                      Number(item.price || 0) * Number(item.quantity || 0),
                    )}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Delivery and Order Summary */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:col-span-3">
          <h2 className="mb-4 font-bold text-[#123D2B]">Payment Summary</h2>

          <div className="max-w-md space-y-3">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-500">Goods Subtotal</span>
              <span className="font-semibold text-[#123D2B]">
                {formatPrice(order.subtotal)}
              </span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-500">Delivery Fee</span>
              <span className="font-semibold text-[#123D2B]">
                {order.deliveryFee == null
                  ? "Awaiting review"
                  : formatPrice(order.deliveryFee)}
              </span>
            </div>

            <div className="flex justify-between gap-4 border-t border-gray-100 pt-3">
              <span className="font-bold text-[#123D2B]">Total</span>
              <span className="text-lg font-bold text-[#123D2B]">
                {order.total == null
                  ? "Awaiting review"
                  : formatPrice(order.total)}
              </span>
            </div>
          </div>

          {order.rejectionReason && (
            <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4">
              <p className="text-xs font-semibold text-red-700">
                Rejection Reason
              </p>
              <p className="mt-1 text-sm text-red-800">
                {order.rejectionReason}
              </p>
            </div>
          )}

          {order.reviewedAt && (
            <p className="mt-5 text-xs text-gray-400">
              Reviewed: {formatDate(order.reviewedAt)}
            </p>
          )}
        </section>
      </div>

      {activeModal && (
        <ReviewModal
          type={activeModal}
          onClose={closeModal}
          onSubmit={
            activeModal === "accept" ? handleAcceptOrder : handleRejectOrder
          }
          saving={saving}
          deliveryFee={deliveryFee}
          setDeliveryFee={setDeliveryFee}
          rejectionReason={rejectionReason}
          setRejectionReason={setRejectionReason}
          subtotal={order.subtotal}
        />
      )}
    </main>
  );
}

export default OrderDetails;
