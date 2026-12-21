import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Check, ArrowUpRight } from "lucide-react";

import { useCart } from "../../../context/CartContext";

function ProductCard({ product, variation }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!variation) return null;

  const variationImage = variation.images?.[0] || variation.image || "";

  const productLink = `/product/${encodeURIComponent(String(product.id))}`;

  function handleAddToCart() {
    addToCart({
      id: `${product.id}_${variation.id}`,
      productId: product.id,
      variationId: variation.id,
      name: product.name,
      variationName: variation.name,
      description: variation.description || product.description,
      price: Number(variation.price),
      image: variationImage,
      images: variation.images || (variation.image ? [variation.image] : []),
      unit: variation.size || "",
      category: product.category,
      quantity: 1,
    });

    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1600);
  }

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#123D2B]/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg sm:rounded-2xl"
    >
      {/* Product Image */}
      <Link to={productLink} className="block">
        <div className="relative aspect-square overflow-hidden bg-[#F0EEE5]">
          {variationImage ? (
            <img
              src={variationImage}
              alt={`${product.name} - ${variation.name}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#245B3E]/40">
              <ShoppingCart size={32} />
            </div>
          )}

          {product.featured && (
            <span className="absolute left-2 top-2 rounded-full bg-[#E8B85C] px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-[#123D2B] shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:text-[10px]">
              Popular Choice
            </span>
          )}

          <div className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#123D2B] shadow-md sm:bottom-3 sm:right-3 sm:h-9 sm:w-9">
            <ArrowUpRight size={16} />
          </div>
        </div>
      </Link>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <p className="text-[9px] font-bold uppercase tracking-wider text-[#8A6428] sm:text-[10px] sm:tracking-[0.15em]">
          {product.category}
        </p>

        <Link to={productLink}>
          <h3 className="mt-1 text-sm font-bold leading-5 text-[#123D2B] hover:text-[#A77B31] sm:text-lg sm:leading-normal">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 min-h-9 text-xs leading-5 text-gray-600 sm:mt-2 sm:text-sm sm:leading-6">
          {variation.description || product.description}
        </p>

        {/* Variation information */}
        <div className="mt-auto border-t border-gray-100 pt-3 sm:pt-4">
          <p className="text-[10px] font-medium leading-4 text-gray-600 sm:text-xs">
            {variation.name}
            {variation.size ? ` · ${variation.size}` : ""}
          </p>

          <div className="mt-2 flex items-center justify-between gap-1.5">
            <p className="min-w-0 text-sm font-bold text-[#123D2B] sm:text-lg">
              ₦{Number(variation.price).toLocaleString("en-NG")}
            </p>

            <motion.button
              type="button"
              onClick={handleAddToCart}
              whileTap={{ scale: 0.92 }}
              aria-label={`Add ${product.name} ${variation.name} to cart`}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all sm:h-10 sm:w-10 ${
                added
                  ? "bg-[#245B3E] text-white"
                  : "bg-[#123D2B] text-white hover:bg-[#E8B85C] hover:text-[#123D2B]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Check size={17} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="cart"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <ShoppingCart size={17} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default ProductCard;
