import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  Search,
  RefreshCw,
  Eye,
  XCircle,
  AlertCircle,
  LoaderCircle,
  CalendarDays,
} from "lucide-react";

import { getOrders } from "../../services/orders/orderService";

// Format prices in Nigerian Naira.
function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

// Format Firestore timestamps.
function formatDate(timestamp) {
  if (!timestamp) return "Date unavailable";

  const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Keep the order statuses consistent.
const statusStyles = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  approved: "bg-green-50 text-green-700 border-green-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

const statusLabels = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

// Display the order status.
function StatusBadge({ status }) {
  const style =
    statusStyles[status] || "bg-gray-100 text-gray-600 border-gray-200";

  const label = statusLabels[status] || status || "Unknown";

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold ${style}`}
    >
      {label}
    </span>
  );
}

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeStatus, setActiveStatus] = useState("all");

  // Load orders from Firestore.
  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getOrders();

      setOrders(result);
    } catch (err) {
      console.error("Unable to load orders:", err);

      setError(
        "We couldn't load your orders. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Calculate order statistics.
  const orderStats = useMemo(() => {
    return {
      total: orders.length,

      pending: orders.filter(
        (order) =>
          order.status === "pending" || order.status === "pending_review",
      ).length,

      approved: orders.filter((order) => order.status === "approved").length,

      rejected: orders.filter((order) => order.status === "rejected").length,
    };
  }, [orders]);

  // Search and filter orders.
  const filteredOrders = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return orders.filter((order) => {
      // Support older pending_review orders while transitioning.
      const orderStatus =
        order.status === "pending_review" ? "pending" : order.status;

      const matchesStatus =
        activeStatus === "all" || orderStatus === activeStatus;

      const matchesSearch =
        !search ||
        order.orderRef?.toLowerCase().includes(search) ||
        order.customer?.fullName?.toLowerCase().includes(search) ||
        order.customer?.email?.toLowerCase().includes(search) ||
        order.customer?.whatsappNumber?.toLowerCase().includes(search) ||
        order.customer?.alternativePhone?.toLowerCase().includes(search) ||
        order.customer?.phone?.toLowerCase().includes(search);

      return matchesStatus && matchesSearch;
    });
  }, [orders, searchTerm, activeStatus]);

  // Statistics displayed at the top.
  const statCards = [
    {
      label: "Total Orders",
      value: orderStats.total,
      icon: ShoppingBag,
      iconStyle: "bg-[#123D2B]/10 text-[#123D2B]",
    },
    {
      label: "Pending Orders",
      value: orderStats.pending,
      icon: Clock3,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      label: "Approved Orders",
      value: orderStats.approved,
      icon: CheckCircle2,
      iconStyle: "bg-green-50 text-green-600",
    },
    {
      label: "Rejected Orders",
      value: orderStats.rejected,
      icon: XCircle,
      iconStyle: "bg-red-50 text-red-600",
    },
  ];

  // Available status filters.
  const filters = [
    { value: "all", label: "All Orders" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ];

  return (
    <main className="min-h-screen bg-[#FAF9F5] p-4 sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A77B31]">
            Store Management
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#123D2B] sm:text-3xl">
            Order Management
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            View and manage customer orders.
          </p>
        </div>

        <button
          type="button"
          onClick={loadOrders}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#123D2B]/15 bg-white px-4 py-3 text-sm font-semibold text-[#123D2B] transition hover:bg-[#F0EEE5] disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh Orders
        </button>
      </div>

      {/* Statistics */}
      <section className="mb-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl border border-[#123D2B]/5 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-gray-500 sm:text-sm">
                    {stat.label}
                  </p>

                  <p className="mt-3 text-2xl font-bold text-[#123D2B]">
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconStyle}`}
                >
                  <Icon size={21} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Orders Table */}
      <section className="overflow-hidden rounded-2xl border border-[#123D2B]/5 bg-white shadow-sm">
        {/* Search and Filters */}
        <div className="border-b border-gray-100 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#123D2B]">All Orders</h2>

              <p className="mt-1 text-xs text-gray-500">
                {orders.length} orders recorded
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search order, customer or phone..."
                className="w-full rounded-xl border border-gray-200 bg-[#FAF9F5] py-3 pl-11 pr-4 text-sm text-[#123D2B] outline-none transition focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10"
              />
            </div>
          </div>

          {/* Status Filters */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveStatus(filter.value)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeStatus === filter.value
                    ? "bg-[#123D2B] text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#245B3E] hover:text-[#123D2B]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center">
            <LoaderCircle size={32} className="animate-spin text-[#245B3E]" />

            <p className="mt-4 text-sm text-gray-500">Loading orders...</p>
          </div>
        ) : error ? (
          /* Error State */
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <AlertCircle size={36} className="text-red-400" />

            <p className="mt-3 text-sm font-semibold text-[#123D2B]">
              Unable to load orders
            </p>

            <p className="mt-2 max-w-sm text-sm text-gray-500">{error}</p>

            <button
              type="button"
              onClick={loadOrders}
              className="mt-5 rounded-full bg-[#123D2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#245B3E]"
            >
              Try Again
            </button>
          </div>
        ) : filteredOrders.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <ShoppingBag size={38} className="text-[#245B3E]/40" />
            <h3 className="mt-4 font-bold text-[#123D2B]">
              {orders.length === 0 ? "No orders yet" : "No matching orders"}
            </h3>
            px-6 py-4 font-semibold
            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              {orders.length === 0
                ? "Customer orders will appear here when they submit checkout."
                : "Try changing your search or status filter."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] text-left text-xs">
                <thead className="bg-[#FAF9F5] text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="">Order</th>

                    <th className="px-3 py-3 font-semibold">Customer</th>

                    <th className="px-3 py-3 font-semibold">Date</th>

                    <th className="px-3 py-3 font-semibold">Items</th>

                    <th className="px-3 py-3 font-semibold">Subtotal</th>

                    <th className="px-3 py-3 font-semibold">Status</th>

                    <th className="px-6 py-4 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition hover:bg-[#FAF9F5]/70"
                    >
                      <td className="	px-3 py-3">
                        <p className="font-bold text-[#123D2B]">
                          {order.orderRef || "No reference"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {order.id.slice(0, 9)}
                        </p>
                      </td>

                      <td className="px-3 py-3">
                        <p className="font-semibold text-[#123D2B]">
                          {order.customer?.fullName || "Unknown customer"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          WhatsApp:{" "}
                          {order.customer?.whatsappNumber ||
                            order.customer?.phone ||
                            "Not provided"}
                        </p>

                        {order.customer?.alternativePhone && (
                          <p className="mt-1 text-xs text-gray-500">
                            Alternative: {order.customer.alternativePhone}
                          </p>
                        )}
                      </td>

                      <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-500">
                        <div className="flex items-center gap-2">
                          <CalendarDays size={15} />
                          {formatDate(order.createdAt)}
                        </div>
                      </td>

                      <td className="px-3 py-3 text-xs text-gray-600">
                        {order.cartCount ??
                          order.items?.reduce(
                            (total, item) => total + Number(item.quantity || 0),
                            0,
                          ) ??
                          0}
                      </td>

                      <td className="whitespace-nowrap px-3 py-3 text-xs font-bold text-[#123D2B]">
                        {formatPrice(order.subtotal)}
                      </td>

                      <td className="px-3 py-3">
                        <StatusBadge
                          status={
                            order.status === "pending_review"
                              ? "pending"
                              : order.status
                          }
                        />
                      </td>

                      <td className="px-3 py-3 text-right">
                        <Link
                          to={`/admin/orders/${order.id}`}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#123D2B]/5 px-3 py-2 text-xs font-bold text-[#123D2B] transition hover:bg-[#123D2B] hover:text-white"
                        >
                          <Eye size={15} />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="space-y-3 p-4 md:hidden">
              {filteredOrders.map((order, index) => (
                <motion.article
                  key={order.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-xl border border-gray-100 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-[#123D2B]">
                        {order.orderRef || "No reference"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {order.customer?.fullName || "Unknown customer"}
                      </p>
                    </div>

                    <StatusBadge
                      status={
                        order.status === "pending_review"
                          ? "pending"
                          : order.status
                      }
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-xs text-gray-400">Order Date</p>

                      <p className="mt-1 text-xs font-medium text-gray-600">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Subtotal</p>

                      <p className="mt-1 text-sm font-bold text-[#123D2B]">
                        {formatPrice(order.subtotal)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Items</p>

                      <p className="mt-1 text-sm font-medium text-gray-600">
                        {order.cartCount ??
                          order.items?.reduce(
                            (total, item) => total + Number(item.quantity || 0),
                            0,
                          ) ??
                          0}
                      </p>
                    </div>

                    <div className="col-span-2">
                      <p className="text-xs text-gray-400">WhatsApp Number</p>

                      <p className="mt-1 text-sm font-medium text-gray-600">
                        {order.customer?.whatsappNumber ||
                          order.customer?.phone ||
                          "Not provided"}
                      </p>
                    </div>

                    {order.customer?.alternativePhone && (
                      <div className="col-span-2">
                        <p className="text-xs text-gray-400">
                          Alternative Phone Number
                        </p>

                        <p className="mt-1 text-sm font-medium text-gray-600">
                          {order.customer.alternativePhone}
                        </p>
                      </div>
                    )}
                  </div>

                  <Link
                    to={`/admin/orders/${order.id}`}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#245B3E]"
                  >
                    <Eye size={16} className="shrink-0 !text-white" />
                    <span className="!text-white">View Order Details</span>
                  </Link>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default ManageOrders;
