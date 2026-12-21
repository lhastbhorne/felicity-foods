import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";

import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Package,
  LoaderCircle,
  FolderPlus,
  X,
} from "lucide-react";

import ProductImageUpload from "../../features/admin/products/components/ProductImageUpload";

import {
  createProduct,
  getProductCategories,
  createProductCategory,
} from "../../features/admin/products/services/productAdminService";

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10";

function createVariation() {
  return {
    id: crypto.randomUUID(),
    name: "",
    description: "",
    images: [],
    size: "",
    price: "",
    available: true,
  };
}

export default function AddProduct() {
  const navigate = useNavigate();
  const categoryPopoverRef = useRef(null);

  // Categories
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryLoadError, setCategoryLoadError] = useState("");

  // Category popover
  const [categoryPopoverOpen, setCategoryPopoverOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [categorySaving, setCategorySaving] = useState(false);
  const [categoryError, setCategoryError] = useState("");

  // Product form
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    featured: false,
    variations: [createVariation()],
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load categories from Firestore
  useEffect(() => {
    async function loadCategories() {
      try {
        setCategoriesLoading(true);
        setCategoryLoadError("");

        const result = await getProductCategories();

        setCategories(result);
      } catch (err) {
        console.error("Unable to load categories:", err);

        setCategoryLoadError(
          "Unable to load product categories. Check your Firestore rules and connection, then refresh.",
        );
      } finally {
        setCategoriesLoading(false);
      }
    }

    loadCategories();
  }, []);

  // Close category popover when clicking outside or pressing Escape
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        categoryPopoverRef.current &&
        !categoryPopoverRef.current.contains(event.target)
      ) {
        setCategoryPopoverOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setCategoryPopoverOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // General product fields
  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  // Variation fields
  function handleVariationChange(id, field, value) {
    setForm((current) => ({
      ...current,
      variations: current.variations.map((variation) =>
        variation.id === id ? { ...variation, [field]: value } : variation,
      ),
    }));
  }

  // Add a variation
  function addVariation() {
    setForm((current) => ({
      ...current,
      variations: [...current.variations, createVariation()],
    }));
  }

  // Remove a variation
  function removeVariation(id) {
    setForm((current) => ({
      ...current,
      variations: current.variations.filter((variation) => variation.id !== id),
    }));
  }

  // Create a category
 async function handleCreateCategory() {
   const categoryName = newCategory.trim();

   if (!categoryName) {
     setCategoryError("Please enter a category name.");
     return;
   }

   setCategoryError("");

   try {
     setCategorySaving(true);

     const category = await createProductCategory(categoryName);

     setCategories((current) =>
       [...current, category].sort((a, b) => a.name.localeCompare(b.name)),
     );

     setForm((current) => ({
       ...current,
       category: category.name,
     }));

     setNewCategory("");
     setCategoryPopoverOpen(false);
   } catch (err) {
     console.error("Category creation failed:", err);

     setCategoryError(err.message || "Unable to create category.");
   } finally {
     setCategorySaving(false);
   }
 }

  // Validate product before submission
  function validateForm() {
    if (!form.name.trim()) {
      return "Please enter a product name.";
    }

    if (!form.description.trim()) {
      return "Please enter a product description.";
    }

    if (!form.category) {
      return "Please create or select a product category first.";
    }

    if (!categories.some((category) => category.name === form.category)) {
      return "The selected category is invalid. Please select an existing category.";
    }

    if (form.variations.length === 0) {
      return "Add at least one product variation.";
    }

    for (let index = 0; index < form.variations.length; index++) {
      const variation = form.variations[index];

      if (!variation.name.trim()) {
        return `Enter a name for variation ${index + 1}.`;
      }

      if (!variation.size.trim()) {
        return `Enter a size or quantity for variation ${index + 1}.`;
      }

      if (!variation.description.trim()) {
        return `Enter a description for variation ${index + 1}.`;
      }

      if (
        variation.price === "" ||
        !Number.isFinite(Number(variation.price)) ||
        Number(variation.price) <= 0
      ) {
        return `Enter a valid price for variation ${index + 1}.`;
      }

      if (variation.images.length === 0) {
        return `Upload at least one image for variation ${index + 1}.`;
      }

      if (variation.images.length > 4) {
        return `Variation ${index + 1} cannot have more than four images.`;
      }
    }

    return "";
  }

  // Submit product
  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);

      const productData = {
        name: form.name.trim(),
        description: form.description.trim(),
        category: form.category,
        featured: form.featured,

        variations: form.variations.map((variation) => ({
          id: variation.id,
          name: variation.name.trim(),
          description: variation.description.trim(),
          size: variation.size.trim(),
          price: Number(variation.price),
          images: variation.images,
          available: variation.available,
        })),
      };

      await createProduct(productData);

      navigate("/admin/products", {
        state: {
          message: "Product added successfully.",
        },
      });
    } catch (err) {
      console.error("Product creation failed:", err);

      setError(err.message || "Unable to create product. Please try again.");

      setSaving(false);
    }
  }

  const canSubmit =
    !saving &&
    !categoriesLoading &&
    categories.length > 0 &&
    Boolean(form.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-5xl space-y-7 pb-12"
    >
      {/* Page heading */}
      <div>
        <Link
          to="/admin"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#245B3E]"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF1EB] p-3 text-[#245B3E]">
            <Package size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#123D2B]">
              Add New Product
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Create a product and add its available variations.
            </p>
          </div>
        </div>
      </div>

      {/* Product errors */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Category loading error */}
      {categoryLoadError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {categoryLoadError}
          <button
            type="button"
            onClick={async () => {
              try {
                setCategoriesLoading(true);
                setCategoryLoadError("");

                const result = await getProductCategories();
                setCategories(result);
              } catch (err) {
                console.error(err);
                setCategoryLoadError(
                  "Unable to load product categories. Please try again.",
                );
              } finally {
                setCategoriesLoading(false);
              }
            }}
            className="ml-2 font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* GENERAL INFORMATION */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-lg font-bold text-[#123D2B]">
            General Information
          </h2>

          <div className="space-y-5">
            {/* Product name */}
            <div>
              <label
                htmlFor="productName"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Parent Product Name *
              </label>

              <input
                id="productName"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Rice, Red Oil, Beans"
                className={inputClass}
                required
              />

              <p className="mt-1 text-xs text-gray-500">
                Enter the general product name. Add different sizes and
                quantities under Product Variations.
              </p>
            </div>

            {/* Product description */}
            <div>
              <label
                htmlFor="productDescription"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                General Description *
              </label>

              <textarea
                id="productDescription"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe this product..."
                className={`${inputClass} resize-y`}
                required
              />
            </div>

            {/* CATEGORY */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="category"
                  className="text-sm font-semibold text-gray-700"
                >
                  Product Category *
                </label>

                {/* Category popover trigger */}
                <div className="relative" ref={categoryPopoverRef}>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryPopoverOpen((current) => !current);
                      setCategoryError("");
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#245B3E] transition hover:text-[#123D2B]"
                  >
                    <FolderPlus size={16} />
                    Create category
                  </button>

                  <AnimatePresence>
                    {categoryPopoverOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute right-0 top-full z-40 mt-3 w-[min(320px,calc(100vw-3rem))] rounded-xl border border-gray-200 bg-white p-4 shadow-xl"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              Create Category
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                              Add a new product category.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setCategoryPopoverOpen(false);
                              setCategoryError("");
                            }}
                            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                            aria-label="Close category form"
                          >
                            <X size={17} />
                          </button>
                        </div>

                        <div>
                          <label
                            htmlFor="newCategory"
                            className="mb-2 block text-xs font-medium text-gray-600"
                          >
                            Category Name
                          </label>

                          <input
                            id="newCategory"
                            type="text"
                            value={newCategory}
                            onChange={(event) =>
                              setNewCategory(event.target.value)
                            }
                            placeholder="e.g. Frozen Foods"
                            className={inputClass}
                            autoFocus
                            required
                          />

                          {categoryError && (
                            <p
                              role="alert"
                              className="mt-2 text-xs text-red-600"
                            >
                              {categoryError}
                            </p>
                          )}

                          <button
                            type="button"
                            onClick={handleCreateCategory}
                            disabled={categorySaving || !newCategory.trim()}
                            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#123D2B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245B3E] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {categorySaving ? (
                              <>
                                <LoaderCircle
                                  size={16}
                                  className="animate-spin"
                                />
                                Creating...
                              </>
                            ) : (
                              <>
                                <Plus size={16} />
                                Save Category
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Category dropdown */}
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
                required
                disabled={categoriesLoading || categories.length === 0}
              >
                <option value="">
                  {categoriesLoading
                    ? "Loading categories..."
                    : categories.length === 0
                      ? "No categories available"
                      : "Select a category"}
                </option>

                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>

              {/* No category message */}
              {!categoriesLoading && categories.length === 0 && (
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <p className="text-sm font-semibold text-amber-800">
                    Create a category first
                  </p>

                  <p className="mt-1 text-xs leading-5 text-amber-700">
                    You need at least one category before adding products. Click
                    Create category above to get started.
                  </p>
                </div>
              )}
            </div>

            {/* Featured product */}
            <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#F5F7F3] p-4">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="h-4 w-4 accent-[#245B3E]"
              />

              <span>
                <span className="block text-sm font-semibold text-[#123D2B]">
                  Featured product
                </span>

                <span className="text-xs text-gray-500">
                  Highlight this product on the website.
                </span>
              </span>
            </label>
          </div>
        </section>

        {/* PRODUCT VARIATIONS */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#123D2B]">
                Product Variations
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Add different sizes and prices for the same product.
              </p>
            </div>

            <button
              type="button"
              onClick={addVariation}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EAF1EB] px-4 py-2.5 text-sm font-semibold text-[#245B3E] transition hover:bg-[#DCE9DE]"
            >
              <Plus size={17} />
              Add variation
            </button>
          </div>

          <div className="space-y-5">
            <AnimatePresence initial={false}>
              {form.variations.map((variation, index) => (
                <motion.div
                  key={variation.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-[#FAFBF9] p-4 sm:p-5"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-[#123D2B]">
                        Variation {index + 1}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Set the size, price and images for this option.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeVariation(variation.id)}
                      disabled={form.variations.length === 1}
                      aria-label={`Remove variation ${index + 1}`}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Variation name */}
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Variation Name *
                        </label>

                        <input
                          value={variation.name}
                          onChange={(event) =>
                            handleVariationChange(
                              variation.id,
                              "name",
                              event.target.value,
                            )
                          }
                          placeholder="e.g. 1 Bag, 5kg Pack"
                          className={inputClass}
                          required
                        />
                      </div>

                      {/* Size */}
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Size / Quantity *
                        </label>

                        <input
                          value={variation.size}
                          onChange={(event) =>
                            handleVariationChange(
                              variation.id,
                              "size",
                              event.target.value,
                            )
                          }
                          placeholder="e.g. 50kg, 5kg, 1 litre"
                          className={inputClass}
                          required
                        />
                      </div>

                      {/* Price */}
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Price (₦) *
                        </label>

                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={variation.price}
                          onChange={(event) =>
                            handleVariationChange(
                              variation.id,
                              "price",
                              event.target.value,
                            )
                          }
                          placeholder="e.g. 68000"
                          className={inputClass}
                          required
                        />
                      </div>

                      {/* Variation description */}
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Variation Description *
                        </label>

                        <textarea
                          value={variation.description}
                          onChange={(event) =>
                            handleVariationChange(
                              variation.id,
                              "description",
                              event.target.value,
                            )
                          }
                          rows={2}
                          placeholder="Describe this size or option..."
                          className={`${inputClass} resize-y`}
                          required
                        />
                      </div>
                    </div>

                    {/* Availability */}
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white p-3">
                      <input
                        type="checkbox"
                        checked={variation.available}
                        onChange={(event) =>
                          handleVariationChange(
                            variation.id,
                            "available",
                            event.target.checked,
                          )
                        }
                        className="h-4 w-4 accent-[#245B3E]"
                      />

                      <span className="text-sm font-medium text-gray-700">
                        Available for purchase
                      </span>
                    </label>

                    {/* Variation images */}
                    <div>
                      <label className="mb-3 block text-sm font-semibold text-gray-700">
                        Variation Images *
                      </label>

                      <ProductImageUpload
                        images={variation.images}
                        onImagesChange={(images) =>
                          handleVariationChange(variation.id, "images", images)
                        }
                      />

                      <p className="mt-2 text-xs text-gray-500">
                        You can upload a maximum of four images for this
                        variation.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={addVariation}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#245B3E]/40 py-4 text-sm font-semibold text-[#245B3E] transition hover:bg-[#EAF1EB]"
          >
            <Plus size={18} />
            Add another variation
          </button>
        </section>

        {/* FORM ACTIONS */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/admin"
            className="rounded-xl border border-gray-300 px-6 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Cancel
          </Link>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={!canSubmit}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#245B3E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#123D2B] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Saving product...
              </>
            ) : (
              <>
                <Save size={17} />
                Save Product
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
