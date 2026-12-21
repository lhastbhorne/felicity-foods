import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "felicity-food-ventures-cart";

function getInitialCart() {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);

    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error("Unable to load saved cart:", error);
    return [];
  }
}

function getProductId(product) {
  return String(product.id ?? product.slug ?? product.name);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getInitialCart);

  // Persist cart whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems]);

  // Add product to cart.
  function addToCart(product, quantity = 1) {
    if (!product || quantity < 1) return;

    const productId = getProductId(product);

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => getProductId(item) === productId,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          getProductId(item) === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...currentItems, { ...product, quantity }];
    });
  }

  // Update an item's quantity.
  function updateQuantity(productId, quantity) {
    setCartItems((currentItems) => {
      if (quantity <= 0) {
        return currentItems.filter(
          (item) => getProductId(item) !== String(productId),
        );
      }

      return currentItems.map((item) =>
        getProductId(item) === String(productId) ? { ...item, quantity } : item,
      );
    });
  }

  // Remove an item completely.
  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => getProductId(item) !== String(productId)),
    );
  }

  // Empty the cart.
  function clearCart() {
    setCartItems([]);
  }

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0,
      ),
    [cartItems],
  );

  const value = {
    cartItems,
    cartCount,
    cartSubtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }

  return context;
}
