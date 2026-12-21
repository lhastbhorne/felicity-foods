import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Bell, Check, ShoppingBag, X } from "lucide-react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

import { db } from "../../services/firebase/firebase";

const ORDERS_COLLECTION = "orders";
const READ_ORDERS_KEY = "felicity-read-order-notifications";

function getReadOrders() {
  try {
    return JSON.parse(localStorage.getItem(READ_ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function AdminNotifications() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [readOrders, setReadOrders] = useState(getReadOrders);
  const [isOpen, setIsOpen] = useState(false);
  const [permission, setPermission] = useState(
    typeof Notification !== "undefined"
      ? Notification.permission
      : "unsupported",
  );

  useEffect(() => {
    const ordersQuery = query(
      collection(db, ORDERS_COLLECTION),
      orderBy("createdAt", "desc"),
    );

    let isFirstSnapshot = true;

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        const newOrders = snapshot.docs.map((orderDoc) => ({
          id: orderDoc.id,
          ...orderDoc.data(),
        }));

        // Only notify for orders added after the first load.
        if (!isFirstSnapshot) {
          snapshot.docChanges().forEach((change) => {
            if (
              change.type === "added" &&
              change.doc.data().status === "pending"
            ) {
              const order = change.doc.data();

              if (
                typeof Notification !== "undefined" &&
                Notification.permission === "granted"
              ) {
                new Notification("New Felicity Foods Order", {
                  body: `${order.customer?.fullName || order.customerName || "A customer"} placed a new order.`,
                  icon: "/favicon.ico",
                  tag: change.doc.id,
                });
              }
            }
          });
        }

        isFirstSnapshot = false;
        setOrders(newOrders);
      },
      (error) => {
        console.error("Notification listener error:", error);
      },
    );

    return () => unsubscribe();
  }, []);

  const pendingOrders = orders.filter((order) => order.status === "pending");

  const unreadOrders = pendingOrders.filter(
    (order) => !readOrders.includes(order.id),
  );

  function markAsRead(orderId) {
    const updatedReadOrders = [...readOrders, orderId];

    setReadOrders(updatedReadOrders);

    localStorage.setItem(READ_ORDERS_KEY, JSON.stringify(updatedReadOrders));
  }

  function openOrder(order) {
    markAsRead(order.id);
    setIsOpen(false);
    navigate(`/admin/orders/${order.id}`);
  }

  async function enableBrowserNotifications() {
    if (typeof Notification === "undefined") {
      return;
    }

    const result = await Notification.requestPermission();
    setPermission(result);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-100"
        aria-label="Open notifications"
      >
        <Bell size={20} />

        {unreadOrders.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
            {unreadOrders.length > 99 ? "99+" : unreadOrders.length}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close notifications"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 z-50 mt-3 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
              <div>
                <h3 className="font-bold text-gray-900">Notifications</h3>
                <p className="text-xs text-gray-500">
                  {unreadOrders.length} unread order
                  {unreadOrders.length !== 1 ? "s" : ""}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {permission === "default" && (
              <div className="border-b border-gray-100 bg-amber-50 p-3">
                <p className="text-xs text-gray-700">
                  Enable browser notifications to receive alerts when new orders
                  arrive.
                </p>

                <button
                  type="button"
                  onClick={enableBrowserNotifications}
                  className="mt-2 text-xs font-bold text-[#123D2B]"
                >
                  Enable notifications
                </button>
              </div>
            )}

            <div className="max-h-96 overflow-y-auto">
              {unreadOrders.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <Bell size={28} className="mx-auto mb-2 text-gray-300" />
                  <p className="text-sm font-medium text-gray-600">
                    You're all caught up.
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    New shop orders will appear here.
                  </p>
                </div>
              ) : (
                unreadOrders.map((order) => (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => openOrder(order)}
                    className="flex w-full items-start gap-3 border-b border-gray-100 px-4 py-4 text-left transition hover:bg-gray-50"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-[#123D2B]">
                      <ShoppingBag size={18} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-gray-900">
                        New shop order
                      </span>

                      <span className="mt-1 block text-xs text-gray-500">
                        {order.customer?.fullName ||
                          order.customerName ||
                          "New customer"}
                      </span>

                      <span className="mt-1 block text-xs font-medium text-[#123D2B]">
                        Ref: {order.orderRef || order.id}
                      </span>
                    </span>

                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-600" />
                  </button>
                ))
              )}
            </div>

            <div className="border-t border-gray-100 p-3">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/admin/orders");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123D2B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245B3E]"
              >
                View all orders
                <Check size={15} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
