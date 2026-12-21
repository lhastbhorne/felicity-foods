import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Package,
  Tag,
  Layers,
  CalendarDays,
  LoaderCircle,
  ImageIcon,
} from "lucide-react";

import {
  getAdminProductById,
  deleteProduct,
} from "../../features/admin/products/services/productAdminService";

function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

function formatDate(timestamp) {
  if (!timestamp) return "Not available";

  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function getVariations(product) {
  if (product.variations?.length) {
    return product.variations;
  }

  // Support older demo products until they are migrated.
  if (product.price !== undefined) {
    return [
      {
        id: "legacy",
        name: product.name,
        description: product.description || "",
        image: product.image || "",
        size: product.unit || "",
        price: product.price,
        available: product.available !== false,
      },
    ];
  }

  return [];
}

function VariationCard({ variation, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
    >
      <div className="flex h-56 items-center justify-center overflow-hidden bg-[#F5F2E9]">
        {variation.image ? (
          <img
            src={variation.image}
            alt={variation.name || "Product variation"}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <ImageIcon size={36} />
            <span className="text-sm">No image available</span>
          </div>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#66806D]">
              Variation {index + 1}
            </p>

            <h3 className="mt-1 text-lg font-bold text-[#123D2B]">
              {variation.name || "Unnamed variation"}
            </h3>
          </div>

          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
              variation.available === false
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-800"
            }`}
          >
            {variation.available === false ? "Unavailable" : "Available"}
          </span>
        </div>

        <p className="min-h-12 text-sm leading-6 text-gray-500">
          {variation.description || "No variation description provided."}
        </p>

        <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#F7F8F5] p-3">
          <div>
            <p className="text-xs text-gray-500">Size / Quantity</p>
            <p className="mt-1 font-semibold text-[#123D2B]">
              {variation.size || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Price</p>
            <p className="mt-1 font-bold text-[#245B3E]">
              {formatPrice(variation.price)}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadProduct() {
      try {
        setLoading(true);
        setError("");

        const result = await getAdminProductById(productId);

        if (!result) {
          throw new Error("Product not found.");
        }

        if (isActive) {
          setProduct(result);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Unable to load product details.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isActive = false;
    };
  }, [productId]);

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await deleteProduct(productId);

      navigate("/admin/products", {
        state: { message: "Product deleted successfully." },
      });
    } catch (err) {
      console.error("Product deletion failed:", err);
      setError(err.message || "Unable to delete product.");
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-3 text-[#245B3E]">
        <LoaderCircle size={23} className="animate-spin" />
        <span className="text-sm font-medium">Loading product details...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
        <Package size={38} className="mx-auto mb-3 text-gray-400" />

        <h2 className="font-bold text-[#123D2B]">Product not found</h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "This product may have been deleted."}
        </p>

        <Link
          to="/admin/products"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#245B3E] px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft size={17} />
          Back to products
        </Link>
      </div>
    );
  }

  const variations = getVariations(product);

  const availableCount = variations.filter(
    (variation) => variation.available !== false,
  ).length;

  const prices = variations
    .map((variation) => Number(variation.price))
    .filter((price) => Number.isFinite(price) && price > 0);

  const lowestPrice = prices.length ? Math.min(...prices) : null;
  const highestPrice = prices.length ? Math.max(...prices) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-6xl space-y-7 pb-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#245B3E]"
        >
          <ArrowLeft size={17} />
          Back to products
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to={`/admin/products/${productId}/edit`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#245B3E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#123D2B]"
          >
            <Pencil size={16} />
            Edit product
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
          >
            {deleting ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Trash2 size={16} />
            )}
            Delete
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* General product information */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 bg-[#F7F8F5] px-5 py-4 sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#66806D]">
            Product overview
          </p>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EAF1EB] px-3 py-1 text-xs font-semibold text-[#245B3E]">
                  {product.category || "Uncategorised"}
                </span>

                {product.featured && (
                  <span className="rounded-full bg-[#FFF2D6] px-3 py-1 text-xs font-semibold text-[#8A5B10]">
                    Featured product
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold text-[#123D2B] sm:text-3xl">
                {product.name}
              </h1>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">
                {product.description || "No general description provided."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl bg-[#F7F8F5] p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <Layers size={16} />
                <span className="text-xs">Variations</span>
              </div>
              <p className="mt-2 text-xl font-bold text-[#123D2B]">
                {variations.length}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7F8F5] p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <Package size={16} />
                <span className="text-xs">Available options</span>
              </div>
              <p className="mt-2 text-xl font-bold text-[#123D2B]">
                {availableCount}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7F8F5] p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <Tag size={16} />
                <span className="text-xs">Lowest price</span>
              </div>
              <p className="mt-2 text-lg font-bold text-[#123D2B]">
                {lowestPrice === null ? "Not set" : formatPrice(lowestPrice)}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7F8F5] p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <CalendarDays size={16} />
                <span className="text-xs">Date added</span>
              </div>
              <p className="mt-2 text-sm font-bold text-[#123D2B]">
                {formatDate(product.createdAt)}
              </p>
            </div>
          </div>

          {highestPrice !== null && highestPrice !== lowestPrice && (
            <p className="text-sm text-gray-500">
              Highest variation price:{" "}
              <span className="font-semibold text-[#245B3E]">
                {formatPrice(highestPrice)}
              </span>
            </p>
          )}
        </div>
      </section>

      {/* Variation details */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#123D2B]">
              Product Variations
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Images, descriptions, prices and availability for each option.
            </p>
          </div>

          <span className="text-sm font-medium text-gray-500">
            {variations.length} {variations.length === 1 ? "option" : "options"}
          </span>
        </div>

        {variations.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {variations.map((variation, index) => (
              <VariationCard
                key={variation.id || index}
                variation={variation}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            <Package size={36} className="mx-auto mb-3 text-gray-400" />
            <p className="font-semibold text-[#123D2B]">No variations added</p>
            <p className="mt-2 text-sm text-gray-500">
              Edit this product to add its available options.
            </p>
          </div>
        )}
      </section>

      <div className="flex justify-end">
        <Link
          to={`/admin/products/${productId}/edit`}
          className="inline-flex items-center gap-2 rounded-xl bg-[#245B3E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123D2B]"
        >
          <Pencil size={17} />
          Edit product information
        </Link>
      </div>
    </motion.div>
  );
}
