import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc, // Add this
} from "firebase/firestore";

import { db } from "../firebase/firebase";

const ORDERS_COLLECTION = "orders";

// Generate a unique-looking order reference.
function generateOrderReference() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `FFV-${randomNumber}`;
}

// CUSTOMER SIDE: Create a new order.
export async function createOrder(orderDraft) {
  const orderRef = generateOrderReference();

  const orderData = {
    ...orderDraft,
    orderRef,
    status: "pending",
    deliveryFee: null,
    total: null,
    createdAt: serverTimestamp(),
    reviewedAt: null,
  };

  const docRef = await addDoc(collection(db, ORDERS_COLLECTION), orderData);

  return {
    ...orderData,
    id: docRef.id,
    submittedAt: new Date().toISOString(),
  };
}

// ADMIN SIDE: Get all orders, newest first.
export async function getOrders() {
  const ordersQuery = query(
    collection(db, ORDERS_COLLECTION),
    orderBy("createdAt", "desc"),
  );

  const snapshot = await getDocs(ordersQuery);

  return snapshot.docs.map((orderDoc) => ({
    id: orderDoc.id,
    ...orderDoc.data(),
  }));
}

// ADMIN SIDE: Get one order using its Firestore document ID.
export async function getOrderById(orderId) {
  const orderRef = doc(db, ORDERS_COLLECTION, orderId);

  const snapshot = await getDoc(orderRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

export async function updateOrderReview(orderId, reviewData) {
  const orderRef = doc(db, ORDERS_COLLECTION, orderId);

  await updateDoc(orderRef, {
    ...reviewData,
    reviewedAt: serverTimestamp(),
  });
}
