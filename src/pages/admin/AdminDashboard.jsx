import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  Package,
  XCircle,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { getOrders } from "../../services/orders/orderService";
import { getShopProducts } from "../../features/shop/services/shopService";

function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

function formatDate(timestamp) {
  if (!timestamp) return "Date unavailable";

  const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  pending_review: "bg-amber-50 text-amber-700",
  approved: "bg-green-50 text-green-700",
  rejected: "bg-red-50 text-red-700",
};

const statusLabels = {
  pending: "Pending",
  pending_review: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    try {
      setLoading(true);
      setError("");

      const [ordersData, productsData] = await Promise.all([
        getOrders(),
        getShopProducts(),
      ]);

      setOrders(ordersData);
      setProducts(productsData);
    } catch (err) {
      console.error("Unable to load dashboard:", err);
      setError("Unable to load dashboard information. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const pendingOrders = orders.filter(
    (order) => order.status === "pending" || order.status === "pending_review",
  ).length;

  const approvedOrders = orders.filter(
    (order) => order.status === "approved",
  ).length;

  const rejectedOrders = orders.filter(
    (order) => order.status === "rejected",
  ).length;

  const stats = [
    {
      title: "Total Shop Orders",
      value: orders.length,
      note: "All customer orders received",
      icon: ShoppingBag,
      iconStyle: "bg-[#245B3E]/10 text-[#245B3E]",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      note: "Awaiting review",
      icon: Clock3,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "Approved Orders",
      value: approvedOrders,
      note: "Orders approved",
      icon: CheckCircle2,
      iconStyle: "bg-green-50 text-green-600",
    },
    {
      title: "Total Products",
      value: products.length,
      note: "Available in the shop",
      icon: Package,
      iconStyle: "bg-blue-50 text-blue-600",
    },
  ];

  const recentOrders = [...orders]
    .sort((a, b) => {
      const dateA = a.createdAt?.toDate
        ? a.createdAt.toDate()
        : new Date(a.createdAt || 0);

      const dateB = b.createdAt?.toDate
        ? b.createdAt.toDate()
        : new Date(b.createdAt || 0);

      return dateB - dateA;
    })
    .slice(0, 5);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <LoaderCircle size={34} className="animate-spin text-[#245B3E]" />
        <p className="mt-4 text-sm text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <AlertCircle size={36} className="text-red-400" />

        <h3 className="mt-4 font-bold text-[#123D2B]">Dashboard unavailable</h3>

        <p className="mt-2 text-sm text-gray-500">{error}</p>

        <button
          type="button"
          onClick={loadDashboard}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245B3E]"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#245B3E]">Store Management</p>

          <h2 className="mt-1 text-2xl font-bold text-[#123D2B] sm:text-3xl">
            Welcome back, Administrator
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage your shop orders and product catalogue.
          </p>
        </div>

        <button
          type="button"
          onClick={loadDashboard}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-[#123D2B] transition hover:bg-[#F5F2E9]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ title, value, note, icon: Icon, iconStyle }) => (
          <article
            key={title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">{title}</p>

              <div className={`rounded-xl p-3 ${iconStyle}`}>
                <Icon size={21} />
              </div>
            </div>

            <p className="mt-5 text-3xl font-bold text-[#123D2B]">{value}</p>

            <p className="mt-1 text-xs text-gray-400">{note}</p>
          </article>
        ))}
      </section>

      {/* Recent Orders and Quick Overview */}
      <section className="grid gap-6 xl:grid-cols-3">
        {/* Recent Shop Orders */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6 xl:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-[#123D2B]">Recent Shop Orders</h3>

              <p className="mt-1 text-sm text-gray-500">
                Latest orders submitted through your online shop.
              </p>
            </div>

            <ShoppingBag className="text-[#245B3E]" size={22} />
          </div>

          {recentOrders.length === 0 ? (
            <div className="mt-8 rounded-xl bg-[#F5F2E9] px-4 py-10 text-center">
              <ShoppingBag
                className="mx-auto mb-3 text-[#245B3E]/60"
                size={30}
              />

              <p className="font-semibold text-[#123D2B]">No shop orders yet</p>

              <p className="mt-1 text-sm text-gray-500">
                Customer checkout orders will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {recentOrders.map((order) => {
                const status =
                  order.status === "pending_review" ? "pending" : order.status;

                return (
                  <div
                    key={order.id}
                    className="flex flex-col justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#123D2B]">
                        {order.orderRef || "No reference"}
                      </p>

                      <p className="mt-1 truncate text-sm text-gray-500">
                        {order.customer?.fullName || "Unknown customer"}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                      <p className="text-sm font-bold text-[#123D2B]">
                        {formatPrice(order.subtotal)}
                      </p>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusStyles[status] || "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {statusLabels[status] || "Unknown"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <Link
            to="/admin/orders"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#123D2B]/10 px-4 py-3 text-sm font-semibold text-[#123D2B] transition hover:bg-[#F5F2E9]"
          >
            Manage Shop Orders
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Quick Overview */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
          <h3 className="font-bold text-[#123D2B]">Order Overview</h3>

          <p className="mt-1 text-sm text-gray-500">
            Current order status summary.
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl bg-amber-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Pending Orders</p>
                <Clock3 size={18} className="text-amber-600" />
              </div>

              <p className="mt-2 text-2xl font-bold text-[#123D2B]">
                {pendingOrders}
              </p>
            </div>

            <div className="rounded-xl bg-green-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Approved Orders</p>
                <CheckCircle2 size={18} className="text-green-600" />
              </div>

              <p className="mt-2 text-2xl font-bold text-[#123D2B]">
                {approvedOrders}
              </p>
            </div>

            <div className="rounded-xl bg-red-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Rejected Orders</p>
                <XCircle size={18} className="text-red-600" />
              </div>

              <p className="mt-2 text-2xl font-bold text-[#123D2B]">
                {rejectedOrders}
              </p>
            </div>
          </div>

          <Link
            to="/admin/products"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-4 py-3 text-sm font-semibold !text-white transition hover:bg-[#245B3E] hover:!text-white"
          >
            <span className="!text-white">Manage Products</span>
            <ArrowRight size={16} className="!text-white" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
