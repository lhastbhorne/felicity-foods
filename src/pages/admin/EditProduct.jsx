import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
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
  getAdminProductById,
  updateProduct,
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

export default function EditProduct() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [newCategory, setNewCategory] = useState("");
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categorySaving, setCategorySaving] = useState(false);
  const [categoryError, setCategoryError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [product, categoryList] = await Promise.all([
          getAdminProductById(productId),
          getProductCategories(),
        ]);

        if (!product) {
          throw new Error("Product not found.");
        }

        if (!isActive) return;

        setCategories(categoryList);

        setForm({
          name: product.name ?? "",
          description: product.description ?? "",
          category: product.category ?? "",
          featured: product.featured ?? false,
          variations:
            product.variations?.length > 0
              ? product.variations.map((variation) => {
                  const images =
                    Array.isArray(variation.images) &&
                    variation.images.length > 0
                      ? variation.images
                      : variation.image
                        ? [variation.image]
                        : [];

                  return {
                    id: variation.id || crypto.randomUUID(),
                    name: variation.name ?? "",
                    description: variation.description ?? "",
                    images,
                    size: variation.size ?? "",
                    price: String(variation.price ?? ""),
                    available: variation.available !== false,
                  };
                })
              : [createVariation()],
        });
      } catch (err) {
        if (isActive) {
          setError(err.message || "Unable to load product.");
        }
      } finally {
        if (isActive) setLoading(false);
      }
    }

    loadData();

    return () => {
      isActive = false;
    };
  }, [productId]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleVariationChange(id, field, value) {
    setForm((current) => ({
      ...current,
      variations: current.variations.map((variation) =>
        variation.id === id ? { ...variation, [field]: value } : variation,
      ),
    }));
  }

  function addVariation() {
    setForm((current) => ({
      ...current,
      variations: [...current.variations, createVariation()],
    }));
  }

  function removeVariation(id) {
    setForm((current) => ({
      ...current,
      variations: current.variations.filter((variation) => variation.id !== id),
    }));
  }

  async function handleCreateCategory() {
    setCategoryError("");

    try {
      setCategorySaving(true);

      const category = await createProductCategory(newCategory);

      setCategories((current) =>
        [...current, category].sort((a, b) => a.name.localeCompare(b.name)),
      );

      setForm((current) => ({
        ...current,
        category: category.name,
      }));

      setNewCategory("");
      setShowCategoryForm(false);
    } catch (err) {
      setCategoryError(err.message || "Unable to create category.");
    } finally {
      setCategorySaving(false);
    }
  }

  function validateForm() {
    if (!form.name.trim()) return "Please enter a product name.";
    if (!form.description.trim()) {
      return "Please enter a general product description.";
    }
    if (!form.category) return "Please select a product category.";
    if (!form.variations.length) {
      return "Add at least one product variation.";
    }

    for (let index = 0; index < form.variations.length; index++) {
      const variation = form.variations[index];

      if (!variation.name.trim()) {
        return `Enter a name for variation ${index + 1}.`;
      }

      if (!variation.description.trim()) {
        return `Enter a description for variation ${index + 1}.`;
      }

      if (!variation.size.trim()) {
        return `Enter a size for variation ${index + 1}.`;
      }

      if (
        !Number.isFinite(Number(variation.price)) ||
        Number(variation.price) <= 0
      ) {
        return `Enter a valid price for variation ${index + 1}.`;
      }

      if (!variation.images.length) {
        return `Upload at least one image for variation ${index + 1}.`;
      }

      if (variation.images.length > 4) {
        return `Variation ${index + 1} cannot have more than four images.`;
      }
    }

    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateProduct(productId, {
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        variations: form.variations.map((variation) => ({
          ...variation,
          name: variation.name.trim(),
          description: variation.description.trim(),
          size: variation.size.trim(),
          price: Number(variation.price),
        })),
      });

      navigate("/admin/products", {
        state: { message: "Product updated successfully." },
      });
    } catch (err) {
      console.error("Product update failed:", err);
      setError(err.message || "Unable to update product.");
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-3 text-[#245B3E]">
        <LoaderCircle size={22} className="animate-spin" />
        <span>Loading product...</span>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <p className="font-semibold text-red-700">
          {error || "Product could not be found."}
        </p>
        <Link
          to="/admin/products"
          className="mt-4 inline-flex font-semibold text-[#245B3E] underline"
        >
          Return to products
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-5xl space-y-7 pb-12"
    >
      <div>
        <Link
          to="/admin/products"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#245B3E]"
        >
          <ArrowLeft size={17} />
          Back to products
        </Link>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF1EB] p-3 text-[#245B3E]">
            <Package size={23} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#123D2B]">Edit Product</h1>
            <p className="mt-1 text-sm text-gray-500">
              Update product information, categories and variations.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-7">
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-lg font-bold text-[#123D2B]">
            General Information
          </h2>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Parent Product Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                General Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className={`${inputClass} resize-y`}
                required
              />
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Product Category *
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setShowCategoryForm((current) => !current);
                    setCategoryError("");
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#245B3E] hover:underline"
                >
                  {showCategoryForm ? (
                    <X size={16} />
                  ) : (
                    <FolderPlus size={16} />
                  )}
                  {showCategoryForm ? "Close" : "Create category"}
                </button>
              </div>

              {showCategoryForm && (
                <div className="mb-4 rounded-xl border border-[#245B3E]/20 bg-[#F5F8F4] p-4">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    New Category Name
                  </label>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={newCategory}
                      onChange={(event) => setNewCategory(event.target.value)}
                      placeholder="e.g. Frozen Foods"
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={handleCreateCategory}
                      disabled={categorySaving || !newCategory.trim()}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#245B3E] disabled:opacity-60"
                    >
                      {categorySaving ? (
                        <LoaderCircle size={16} className="animate-spin" />
                      ) : (
                        <Plus size={16} />
                      )}
                      Add Category
                    </button>
                  </div>

                  {categoryError && (
                    <p className="mt-2 text-sm text-red-600">{categoryError}</p>
                  )}
                </div>
              )}

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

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

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#123D2B]">
                Product Variations
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Edit each variation's size, price and images.
              </p>
            </div>

            <button
              type="button"
              onClick={addVariation}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EAF1EB] px-4 py-2.5 text-sm font-semibold text-[#245B3E] hover:bg-[#DCE9DE]"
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
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-[#FAFBF9] p-4 sm:p-5"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-bold text-[#123D2B]">
                      Variation {index + 1}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeVariation(variation.id)}
                      disabled={form.variations.length === 1}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-30"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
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
                        />
                      </div>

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
                          placeholder="e.g. 50kg, 5kg"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Price (₦) *
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={variation.price}
                          onChange={(event) =>
                            handleVariationChange(
                              variation.id,
                              "price",
                              event.target.value,
                            )
                          }
                          className={inputClass}
                        />
                      </div>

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
                          className={`${inputClass} resize-y`}
                        />
                      </div>
                    </div>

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
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={addVariation}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#245B3E]/40 py-4 text-sm font-semibold text-[#245B3E] hover:bg-[#EAF1EB]"
          >
            <Plus size={18} />
            Add another variation
          </button>
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/admin/products"
            className="rounded-xl border border-gray-300 px-6 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#245B3E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2B] disabled:opacity-60"
          >
            {saving ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Saving changes...
              </>
            ) : (
              <>
                <Save size={17} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
