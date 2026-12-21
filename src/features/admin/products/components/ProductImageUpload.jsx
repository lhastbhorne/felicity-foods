import { useRef, useState } from "react";
import { ImagePlus, X, UploadCloud, LoaderCircle } from "lucide-react";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

const MAX_IMAGES = 4;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function ProductImageUpload({ images = [], onImagesChange }) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleUpload(event) {
    const selectedFiles = Array.from(event.target.files || []);
    event.target.value = "";

    if (!selectedFiles.length) return;

    setError("");

    const remainingSlots = MAX_IMAGES - images.length;

    if (selectedFiles.length > remainingSlots) {
      setError(
        `You can only add ${remainingSlots} more image(s). Maximum is four.`,
      );
      return;
    }

    const invalidFile = selectedFiles.find(
      (file) => !file.type.startsWith("image/"),
    );

    if (invalidFile) {
      setError("Please select valid image files.");
      return;
    }

    const oversizedFile = selectedFiles.find(
      (file) => file.size > MAX_FILE_SIZE,
    );

    if (oversizedFile) {
      setError("Each image must not exceed 5MB.");
      return;
    }

    if (!CLOUD_NAME || !UPLOAD_PRESET) {
      setError(
        "Cloudinary configuration is missing. Check your .env.local file.",
      );
      return;
    }

    setUploading(true);

    try {
      const uploadedUrls = await Promise.all(
        selectedFiles.map(async (file) => {
          const formData = new FormData();

          formData.append("file", file);
          formData.append("upload_preset", UPLOAD_PRESET);
          formData.append("folder", "felicity-food-ventures/products");

          const response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
            {
              method: "POST",
              body: formData,
            },
          );

          const result = await response.json();

          if (!response.ok) {
            throw new Error(
              result.error?.message || `Failed to upload ${file.name}.`,
            );
          }

          return result.secure_url;
        }),
      );

      onImagesChange([...images, ...uploadedUrls]);
    } catch (err) {
      console.error("Cloudinary upload failed:", err);

      setError(err.message || "Unable to upload images. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  function removeImage(index) {
    onImagesChange(images.filter((_, imageIndex) => imageIndex !== index));
    setError("");
  }

  const canUploadMore = images.length < MAX_IMAGES;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {images.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="group relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
          >
            <img
              src={image}
              alt={`Variation image ${index + 1}`}
              className="h-36 w-full object-cover"
            />

            <button
              type="button"
              onClick={() => removeImage(index)}
              disabled={uploading}
              aria-label={`Remove image ${index + 1}`}
              className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-600 shadow-md transition hover:bg-red-50 disabled:opacity-50"
            >
              <X size={16} />
            </button>

            {index === 0 && (
              <span className="absolute bottom-2 left-2 rounded-md bg-[#123D2B] px-2 py-1 text-[10px] font-semibold text-white">
                Main image
              </span>
            )}
          </div>
        ))}

        {canUploadMore && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex min-h-36 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-3 text-center transition hover:border-[#245B3E] hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? (
              <LoaderCircle size={27} className="animate-spin text-[#245B3E]" />
            ) : (
              <ImagePlus size={27} className="text-[#245B3E]" />
            )}

            <span className="mt-2 text-xs font-semibold text-[#123D2B]">
              {uploading ? "Uploading..." : "Add images"}
            </span>

            <span className="mt-1 text-[10px] text-gray-500">
              {images.length}/{MAX_IMAGES} images
            </span>
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        multiple
        onChange={handleUpload}
        disabled={uploading || !canUploadMore}
        className="hidden"
      />

      <p className="mt-3 text-xs text-gray-500">
        Upload up to four images per variation. PNG, JPG or WEBP. Maximum 5MB
        per image.
      </p>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
