import { collection, getDocs, orderBy, query } from "firebase/firestore";

import { db } from "../../../services/firebase/firebase";

const PRODUCTS_COLLECTION = "products";

export async function getShopProducts() {
  const productsRef = collection(db, PRODUCTS_COLLECTION);

  const productsQuery = query(productsRef, orderBy("createdAt", "desc"));

  const snapshot = await getDocs(productsQuery);

  return snapshot.docs
    .map((productDoc) => {
      const data = productDoc.data();

      const variations = (data.variations || []).filter(
        (variation) => variation.available !== false,
      );

      // Do not show products without an available variation.
      if (variations.length === 0) {
        return null;
      }

      return {
        id: productDoc.id,
        name: data.name || "",
        description: data.description || "",
        category: data.category || "Other",
        featured: data.featured ?? false,
        variations,
        displayVariation: variations[0],
      };
    })
    .filter(Boolean);
}
