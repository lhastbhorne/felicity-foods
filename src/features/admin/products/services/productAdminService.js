import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../../../services/firebase/firebase";

const PRODUCTS_COLLECTION = "products";
const CATEGORIES_COLLECTION = "categories";

const productsRef = collection(db, PRODUCTS_COLLECTION);
const categoriesRef = collection(db, CATEGORIES_COLLECTION);

function prepareVariations(variations) {
  return variations.map((variation) => {
    const images =
      Array.isArray(variation.images) && variation.images.length
        ? variation.images
        : variation.image
          ? [variation.image]
          : [];

    return {
      id: variation.id || crypto.randomUUID(),
      name: variation.name.trim(),
      description: variation.description.trim(),
      size: variation.size.trim(),
      price: Number(variation.price),
      images,
      image: images[0] || "",
      available: variation.available ?? true,
    };
  });
}

function prepareProductData(productData) {
  return {
    name: productData.name.trim(),
    description: productData.description.trim(),
    category: productData.category,
    featured: productData.featured ?? false,
    variations: prepareVariations(productData.variations),
  };
}

// PRODUCTS

export async function getAdminProducts() {
  const productsQuery = query(productsRef, orderBy("createdAt", "desc"));

  const snapshot = await getDocs(productsQuery);

  return snapshot.docs.map((productDoc) => ({
    id: productDoc.id,
    ...productDoc.data(),
  }));
}

export async function getAdminProductById(productId) {
  const productRef = doc(db, PRODUCTS_COLLECTION, productId);
  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

export async function createProduct(productData) {
  const newProduct = {
    ...prepareProductData(productData),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const result = await addDoc(productsRef, newProduct);
  return result.id;
}

export async function updateProduct(productId, productData) {
  const productRef = doc(db, PRODUCTS_COLLECTION, productId);

  await updateDoc(productRef, {
    ...prepareProductData(productData),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProduct(productId) {
  await deleteDoc(doc(db, PRODUCTS_COLLECTION, productId));
}

// CATEGORIES

export async function getProductCategories() {
  const snapshot = await getDocs(query(categoriesRef, orderBy("name", "asc")));

  return snapshot.docs.map((categoryDoc) => ({
    id: categoryDoc.id,
    ...categoryDoc.data(),
  }));
}

export async function createProductCategory(categoryName) {
  const name = categoryName.trim();

  if (!name) {
    throw new Error("Enter a category name.");
  }

  const normalizedName = name.toLowerCase();

  const existingCategories = await getDocs(categoriesRef);

  const duplicate = existingCategories.docs.some(
    (categoryDoc) =>
      categoryDoc.data().normalizedName === normalizedName ||
      categoryDoc.data().name?.trim().toLowerCase() === normalizedName,
  );

  if (duplicate) {
    throw new Error("This category already exists.");
  }

  const result = await addDoc(categoriesRef, {
    name,
    normalizedName,
    createdAt: serverTimestamp(),
  });

  return {
    id: result.id,
    name,
    normalizedName,
  };
}
