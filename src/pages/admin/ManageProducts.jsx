import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Plus,
  Search,
  Package,
  Eye,
  Pencil,
  LoaderCircle,
  ImageIcon,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";

import {
  getAdminProducts,
  getProductCategories,
} from "../../features/admin/products/services/productAdminService";

function formatPrice(price) {
  return `₦${Number(price || 0).toLocaleString("en-NG")}`;
}

function getVariations(product) {
  if (product.variations?.length) {
    return product.variations;
  }

  // Support older products that used a single price and image.
  if (product.price !== undefined) {
    return [
      {
        id: "legacy",
        name: product.name,
        price: product.price,
        image: product.image || "",
        available: product.available !== false,
      },
    ];
  }

  return [];
}

function getProductImage(product) {
  const variations = getVariations(product);
  const firstVariation = variations[0];

  return (
    firstVariation?.images?.[0] || firstVariation?.image || product.image || ""
  );
}

function getPriceRange(product) {
  const prices = getVariations(product)
    .map((variation) => Number(variation.price))
    .filter((price) => Number.isFinite(price) && price > 0);

  if (!prices.length) return "Price not set";

  const lowest = Math.min(...prices);
  const highest = Math.max(...prices);

  if (lowest === highest) return formatPrice(lowest);

  return `${formatPrice(lowest)} – ${formatPrice(highest)}`;
}

function ProductCard({ product, index }) {
  const variations = getVariations(product);

  const availableCount = variations.filter(
    (variation) => variation.available !== false,
  ).length;

  const image = getProductImage(product);

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.2) }}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#F5F2E9]">
        {image ? (
          <img
            src={image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <ImageIcon size={38} />
            <span className="text-sm">No image available</span>
          </div>
        )}

        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-[#FFF2D6] px-3 py-1 text-xs font-semibold text-[#8A5B10]">
            Featured
          </span>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#66806D]">
            {product.category || "Uncategorised"}
          </p>

          <h2 className="mt-1 text-lg font-bold text-[#123D2B]">
            {product.name}
          </h2>

          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
            {product.description || "No product description provided."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#F7F8F5] p-3">
          <div>
            <p className="text-xs text-gray-500">Variations</p>
            <p className="mt-1 font-bold text-[#123D2B]">{variations.length}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Available options</p>
            <p className="mt-1 font-bold text-[#123D2B]">{availableCount}</p>
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-500">Price range</p>
          <p className="mt-1 font-bold text-[#245B3E]">
            {getPriceRange(product)}
          </p>
        </div>

        <div className="flex gap-2 border-t border-gray-100 pt-4">
          <Link
            to={`/admin/products/${product.id}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <Eye size={16} />
            View
          </Link>

          <Link
            to={`/admin/products/${product.id}/edit`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#245B3E] px-3 py-2.5 text-sm font-semibold !text-white transition hover:bg-[#123D2B] hover:!text-white"
          >
            <Pencil size={16} className="!text-white" />
            <span className="!text-white">Edit</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");

      const productResult = await getAdminProducts();
      setProducts(productResult);

      try {
        const categoryResult = await getProductCategories();
        setCategories(categoryResult);
        setCategoryError("");
      } catch (categoryErr) {
        console.error("Unable to load categories:", categoryErr);
        setCategoryError("Category filters could not be loaded.");
      }
    } catch (err) {
      console.error("Unable to load products:", err);
      setError(err.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const variations = getVariations(product);

      const matchesSearch =
        !search ||
        product.name?.toLowerCase().includes(search) ||
        product.description?.toLowerCase().includes(search) ||
        product.category?.toLowerCase().includes(search) ||
        variations.some(
          (variation) =>
            variation.name?.toLowerCase().includes(search) ||
            variation.size?.toLowerCase().includes(search) ||
            variation.description?.toLowerCase().includes(search),
        );

      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const categoryOptions = useMemo(() => {
    if (categories.length) return categories;

    // Fallback if the categories collection cannot be loaded.
    return [
      ...new Set(products.map((product) => product.category).filter(Boolean)),
    ]
      .sort()
      .map((name) => ({ id: name, name }));
  }, [categories, products]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-7xl space-y-7 pb-12"
    >
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#123D2B] sm:text-3xl">
            Products
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            View, manage and update your product catalogue.
          </p>
        </div>

        <Link
          to="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#245B3E] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#123D2B] hover:!text-white"
        >
          <Plus size={18} className="!text-white" />
          <span className="!text-white">Add New Product</span>
        </Link>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#EAF1EB] p-3 text-[#245B3E]">
              <Package size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Total products</p>
              <p className="text-2xl font-bold text-[#123D2B]">
                {products.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#FFF2D6] p-3 text-[#8A5B10]">
              <SlidersHorizontal size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Categories</p>
              <p className="text-2xl font-bold text-[#123D2B]">
                {categoryOptions.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#EAF1EB] p-3 text-[#245B3E]">
              <Package size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Search results</p>
              <p className="text-2xl font-bold text-[#123D2B]">
                {filteredProducts.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_240px_auto]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products, variations, sizes..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#245B3E]"
          >
            <option value="all">All categories</option>

            {categoryOptions.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={loadProducts}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {categoryError && (
          <p className="mt-3 text-xs text-amber-700">{categoryError}</p>
        )}
      </section>

      {/* Product list */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-64 items-center justify-center gap-3 text-[#245B3E]">
          <LoaderCircle size={24} className="animate-spin" />
          <span className="text-sm font-medium">Loading products...</span>
        </div>
      ) : filteredProducts.length > 0 ? (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-[#123D2B]">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <Package size={42} className="mx-auto mb-4 text-gray-300" />

          <h2 className="text-lg font-bold text-[#123D2B]">
            {products.length === 0 ? "No products yet" : "No matching products"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            {products.length === 0
              ? "Your product catalogue is currently empty. Add your first product to get started."
              : "Try another search term or select a different category."}
          </p>

          {products.length === 0 ? (
            <Link
              to="/admin/products/new"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#245B3E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#123D2B]"
            >
              <Plus size={17} />
              Add Product
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              className="mt-5 text-sm font-semibold text-[#245B3E] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
}
